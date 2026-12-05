<script lang="ts">
    import { createEventDispatcher,onMount,onDestroy } from "svelte"
    import { Main } from "../../../types/IPC/Main"
    import { ToMain } from "../../../types/IPC/ToMain"
    import { requestMain,sendMain,receiveToMain,destroyMain } from "../../IPC/main"
    import { encodeFilePath } from "../helpers/media"
    import { geminiFileType,type DiskEntry } from "../../utils/jaGeminiLibrary"
    import { queuedHymnThumbnail } from "../../utils/jaHymnThumbnailQueue"
    import { normalizeJAContentPath } from "../../utils/jaHymnPaths"
    import { JA_EMBLEM_STORAGE,readEmblemLinks,resolveEmblems,emblemSearch,type EmblemResource,type EmblemLinks } from "../../utils/jaEmblems"
    const dispatch=createEventDispatcher()
    export let preparedPath=""
    let links:EmblemLinks={root:"",overrides:{}}
    let resources:EmblemResource[]=resolveEmblems(links,[])
    let category="Todos",query="",status="",busy=false,limit=90
    let generation=0,mappingId=""
    let thumbnails:Record<string,string>={}
    let thumbnailPending=new Set<string>()
    $: categories=["Todos",...new Set(resources.map(r=>r.category))]
    $: filtered=emblemSearch(resources,category,query)
    $: linked=resources.filter(r=>!r.extra&&r.available).length
    function persist(){
        try{localStorage.setItem(JA_EMBLEM_STORAGE,JSON.stringify(links))}
        catch(error){status="No se pudieron guardar las referencias: "+String(error)}
    }
    async function scan(){
        const token=++generation
        const snapshot={root:links.root,overrides:{...links.overrides}}
        busy=true;status=""
        const entries:DiskEntry[]=[]
        const failures:string[]=[]
        const roots=new Map<string,string>()
        if(snapshot.root)roots.set(normalizeJAContentPath(snapshot.root),snapshot.root)
        for(const p of Object.values(snapshot.overrides)){
            const parent=p.replace(/[\\/][^\\/]+$/,"")
            if(parent && parent!==p)roots.set(normalizeJAContentPath(parent),parent)
        }
        try{
            for(const root of roots.values()){
                try{
                    const result=await requestMain(Main.READ_FOLDER,{path:root,depth:5},undefined,60000)
                    if(token!==generation)return
                    if(!result){failures.push(root);continue}
                    entries.push(...Object.values(result))
                }catch{if(token!==generation)return;failures.push(root)}
            }
            if(token!==generation)return
            resources=resolveEmblems(snapshot,entries)
            limit=90
            status=failures.length?"No se pudieron leer "+failures.length+" carpetas: "+failures.join(" · "):""
        }finally{if(token===generation)busy=false}
    }
    function link(){sendMain(Main.OPEN_FOLDER,{channel:"JA_GEMINI_EMBLEM_FOLDER",title:"Vincular carpeta raíz de emblemas e ideales"})}
    function map(id:string){
        mappingId=id
        sendMain(Main.OPEN_FILE,{id:"ja-gemini-emblem-map",channel:"JA_GEMINI_EMBLEM_FILE",title:"Vincular recurso original",multiple:false,read:false,filter:{name:"Imágenes, audio y video",extensions:["png","jpg","jpeg","webp","gif","mp4","webm","mov","mp3","wav","m4a","ogg","aac"]}})
    }
    function unlink(){
        if(!confirm("¿Desvincular carpeta y referencias manuales? No se borrará ningún archivo."))return
        links={root:"",overrides:{}};persist();void scan()
    }
    function clearMapping(id:string){
        const overrides={...links.overrides};delete overrides[id]
        links={...links,overrides};persist();void scan()
    }
    function thumb(node:HTMLElement,resource:EmblemResource){
        let active=true
        const observer=new IntersectionObserver(entries=>{
            if(!entries.some(e=>e.isIntersecting))return
            observer.disconnect()
            if(resource.kind!=="video"||thumbnailPending.has(resource.path)||thumbnails[resource.path])return
            thumbnailPending.add(resource.path)
            void queuedHymnThumbnail(resource.path).then(path=>{
                if(active&&path)thumbnails={...thumbnails,[resource.path]:path}
            }).catch(()=>{}).finally(()=>thumbnailPending.delete(resource.path))
        },{rootMargin:"120px"})
        observer.observe(node)
        return {destroy(){active=false;observer.disconnect()}}
    }
    onMount(()=>{
        try{links=readEmblemLinks(localStorage.getItem(JA_EMBLEM_STORAGE))}catch{}
        const folderToken=receiveToMain(ToMain.OPEN_FOLDER2,({channel,path})=>{
            if(channel!=="JA_GEMINI_EMBLEM_FOLDER"||!path)return
            links={...links,root:path};persist();void scan()
        })
        const fileToken=receiveToMain(ToMain.OPEN_FILE2,({channel,files})=>{
            if(channel!=="JA_GEMINI_EMBLEM_FILE")return
            const id=mappingId;mappingId=""
            const path=Array.isArray(files)&&typeof files[0]==="string"?files[0]:""
            if(!id||!path)return
            if(!geminiFileType(path)){status="Formato no compatible.";return}
            links={...links,overrides:{...links.overrides,[id]:path}};persist();void scan()
        })
        void scan()
        return ()=>{destroyMain(folderToken);destroyMain(fileToken)}
    })
    onDestroy(()=>{generation++})
</script>
<section class="emblems">
    <header class="emblem-head">
        <div><h2>Emblemas e ideales JA</h2><p>Recursos originales · {linked} de 27 referencias disponibles · {resources.filter(r=>r.extra).length} adicionales</p></div>
        <div class="actions"><button on:click={link} disabled={busy}>▣ {links.root?"Cambiar carpeta":"Vincular carpeta"}</button><button on:click={scan} disabled={busy}>↻ Actualizar</button><button on:click={unlink} disabled={busy||(!links.root&&!Object.keys(links.overrides).length)}>Desvincular</button></div>
    </header>
    <div class="source" title={links.root}>{links.root||"Vincula la raíz que contiene AVENTUREROS, CONQUISTADORES, GUIAS MAYORES, JA y BANDERA MEXICANA."}</div>
    {#if busy}<p class="notice" role="status">Leyendo archivos originales…</p>{:else if status}<p class="notice" role="alert">{status}</p>{/if}
    <div class="filters">
        <select aria-label="Filtrar por ministerio" bind:value={category} on:change={()=>limit=90}>{#each categories as c}<option value={c}>{c}</option>{/each}</select>
        <input aria-label="Buscar emblemas e ideales" placeholder="Buscar voto, ley, himno, marcha…" bind:value={query} on:input={()=>limit=90}/>
        <span>{filtered.length} resultados</span>
    </div>
    <div class="emblem-grid">
        {#each filtered.slice(0,limit) as resource (resource.id+":"+resource.path)}
            <article class:chosen={!!resource.path&&normalizeJAContentPath(preparedPath)===normalizeJAContentPath(resource.path)}>
                <button class="resource-card" disabled={!resource.available||busy} on:click={()=>dispatch("prepare",resource.path)} title={resource.path||"Recurso pendiente de vincular"}>
                    <div class="visual" use:thumb={resource}>
                        {#if resource.kind==="image"}
                            <img src={encodeFilePath(resource.path)} alt="" loading="lazy" on:error={e=>e.currentTarget.style.visibility="hidden"}/>
                        {:else if resource.kind==="video"&&thumbnails[resource.path]}
                            <img src={encodeFilePath(thumbnails[resource.path])} alt="" loading="lazy"/>
                        {:else}
                            <span>{resource.kind==="audio"?"♫":resource.kind==="video"?"▶":"▧"}</span>
                        {/if}
                    </div>
                    <strong>{resource.title}</strong><small>{resource.category}</small>
                    <small class:missing={!resource.available}>{resource.available?"Disponible · "+resource.kind:"Pendiente de vincular"}</small>
                </button>
                <div class="card-actions">
                    {#if resource.available}<button disabled={busy} on:click={()=>dispatch("prepare",resource.path)}>Preparar</button>{/if}
                    {#if !resource.extra}<button disabled={busy} on:click={()=>map(resource.id)}>{resource.available?"Cambiar":"Vincular"}</button>{/if}
                    {#if links.overrides[resource.id]}<button disabled={busy} on:click={()=>clearMapping(resource.id)} title="Volver a la ruta del inventario">Restaurar ruta</button>{/if}
                </div>
            </article>
        {/each}
    </div>
    {#if !filtered.length}<p class="notice">No hay recursos que coincidan con el filtro.</p>{/if}
    {#if filtered.length>limit}<button on:click={()=>limit+=90}>Mostrar más</button>{/if}
    <footer>Selecciona para preparar en Vista previa. Usa Quick Play o Cortar para emitir a las pantallas marcadas. Sin pantalla externa, consulta la Vista previa y utiliza sus controles locales.</footer>
</section>
<style>
    .emblems{display:flex;flex-direction:column;gap:10px;padding:10px;min-height:0;height:100%;overflow:auto;color:#e4eaf5;font-size:12px}
    .emblem-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center}
    h2{font-size:17px;font-weight:700;color:#f0cb61;margin:0} p{margin:3px 0;color:#b8c8dd}
    button,select,input{background:#12294b;border:1px solid #36577e;color:#e4eaf5;border-radius:6px;padding:6px 9px}
    button:disabled{opacity:.5;cursor:not-allowed}button:not(:disabled):hover{border-color:#e6c263}
    .actions,.filters,.card-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.filters input{flex:1;min-width:130px}
    .source,.notice,footer{padding:8px;border-radius:6px;background:#0c1b37;overflow-wrap:anywhere;color:#b8c8dd}.notice{color:#e7c96a}
    .emblem-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:8px}
    article{display:flex;flex-direction:column;border:1px solid #29466a;background:#0d1d3b;border-radius:8px;min-width:0;padding:6px}
    article.chosen{border-color:#efc34a;box-shadow:0 0 0 1px #efc34a}
    .resource-card{display:flex;flex-direction:column;text-align:left;gap:4px;background:transparent;border:none;flex:1;padding:0}
    .visual{width:100%;aspect-ratio:16/9;background:#061228;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:4px;color:#f0cb61;font-size:24px}
    img{width:100%;height:100%;object-fit:contain}
    strong{font-size:12px;overflow-wrap:anywhere}small{font-size:10px;color:#b2c3db}.missing{color:#e5bc65}
    .card-actions{margin-top:7px}.card-actions button{font-size:10px;padding:4px 6px}footer{font-size:11px;margin-top:auto}
</style>
