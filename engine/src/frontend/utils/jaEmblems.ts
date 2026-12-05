import { geminiFileType, type DiskEntry, type GeminiMediaType } from "./jaGeminiLibrary"
import { isPathInJACollection, normalizeJAContentPath } from "./jaHymnPaths"

export type EmblemSpec={id:string;category:string;title:string;relativePath:string}
export type EmblemResource=EmblemSpec & {path:string;kind:GeminiMediaType|null;available:boolean;extra?:boolean}
export const JA_EMBLEM_CATALOG:EmblemSpec[]=[
    {
        "id": "av.voto",
        "category": "Aventureros",
        "title": "Voto de Aventureros",
        "relativePath": "AVENTUREROS/voto aventureros.png"
    },
    {
        "id": "av.ley",
        "category": "Aventureros",
        "title": "Ley de Aventureros",
        "relativePath": "AVENTUREROS/ley de aventureros.png"
    },
    {
        "id": "av.himno",
        "category": "Aventureros",
        "title": "Himno de Aventureros",
        "relativePath": "AVENTUREROS/Aventureros.mp4"
    },
    {
        "id": "mx.juramento",
        "category": "México",
        "title": "Juramento a la bandera",
        "relativePath": "BANDERA MEXICANA/juramento.png"
    },
    {
        "id": "mx.dios",
        "category": "México",
        "title": "Dios guarde a México",
        "relativePath": "BANDERA MEXICANA/Dios guarde a Mexico.mp4"
    },
    {
        "id": "mx.himno",
        "category": "México",
        "title": "Himno Nacional Mexicano",
        "relativePath": "BANDERA MEXICANA/Himno Nacional Mexicano.mp4"
    },
    {
        "id": "co.voto",
        "category": "Conquistadores",
        "title": "Voto del Conquistador",
        "relativePath": "CONQUISTADORES/Voto del conquistador_1.png"
    },
    {
        "id": "co.ley",
        "category": "Conquistadores",
        "title": "Ley del Conquistador",
        "relativePath": "CONQUISTADORES/Ley del Conquistador.png"
    },
    {
        "id": "co.himno",
        "category": "Conquistadores",
        "title": "Himno de Conquistadores",
        "relativePath": "CONQUISTADORES/Conquistadores.mp4"
    },
    {
        "id": "gm.voto",
        "category": "Guías Mayores",
        "title": "Voto de Guías Mayores",
        "relativePath": "GUIAS MAYORES/voto guias.png"
    },
    {
        "id": "gm.blanco",
        "category": "Guías Mayores",
        "title": "Blanco de Guías Mayores",
        "relativePath": "GUIAS MAYORES/blanco guias.png"
    },
    {
        "id": "gm.lema",
        "category": "Guías Mayores",
        "title": "Lema de Guías Mayores",
        "relativePath": "GUIAS MAYORES/lema GUias.png"
    },
    {
        "id": "gm.himno",
        "category": "Guías Mayores",
        "title": "Himno de Guías Mayores",
        "relativePath": "GUIAS MAYORES/Guias Mayores.mp4"
    },
    {
        "id": "ja.voto",
        "category": "JA y Líderes Juveniles",
        "title": "Voto JA",
        "relativePath": "JA/Voto JA.jpg"
    },
    {
        "id": "ja.blanco",
        "category": "JA y Líderes Juveniles",
        "title": "Blanco JA",
        "relativePath": "JA/Blanco.jpg"
    },
    {
        "id": "ja.lema",
        "category": "JA y Líderes Juveniles",
        "title": "Lema JA",
        "relativePath": "JA/Lema.jpg"
    },
    {
        "id": "ja.mision",
        "category": "JA y Líderes Juveniles",
        "title": "Misión JA",
        "relativePath": "JA/Mision.jpg"
    },
    {
        "id": "ja.biblia",
        "category": "JA y Líderes Juveniles",
        "title": "Voto a la Biblia",
        "relativePath": "JA/Voto a la Biblia.jpg"
    },
    {
        "id": "ja.himno",
        "category": "JA y Líderes Juveniles",
        "title": "Quiero ser un JA fiel",
        "relativePath": "JA/Quiero ser un JA fiel.mp4"
    },
    {
        "id": "audio.banderas",
        "category": "Audio ceremonial",
        "title": "Entrada de banderas del MJ",
        "relativePath": "Entrada de banderas del MJ (para ceremonias).mp3"
    },
    {
        "id": "audio.oficiales",
        "category": "Audio ceremonial",
        "title": "Entrada de oficiales y aspirantes",
        "relativePath": "Entrada oficiales y aspirantes.m4a"
    },
    {
        "id": "audio.previa",
        "category": "Audio ceremonial",
        "title": "Música previa",
        "relativePath": "Musica previa.wav"
    },
    {
        "id": "mx.marcha",
        "category": "México",
        "title": "Marcha de entrada de México",
        "relativePath": ""
    },
    {
        "id": "mx.toque",
        "category": "México",
        "title": "Toque de Bandera",
        "relativePath": ""
    },
    {
        "id": "biblia.marcha",
        "category": "Audio ceremonial",
        "title": "Instrumental de entrada de la Biblia",
        "relativePath": ""
    },
    {
        "id": "ja.legion",
        "category": "JA y Líderes Juveniles",
        "title": "Legión de Honor",
        "relativePath": ""
    },
    {
        "id": "ja.cada",
        "category": "JA y Líderes Juveniles",
        "title": "En cada Iglesia un Club",
        "relativePath": ""
    }
]
export const JA_EMBLEM_STORAGE="ja-gemini-emblems-v1"
export type EmblemLinks={root:string;overrides:Record<string,string>}
export function readEmblemLinks(raw:string|null):EmblemLinks {
    try{
        const parsed=JSON.parse(raw||"{}")
        const root=typeof parsed?.root==="string"?parsed.root:""
        const overrides:Record<string,string>={}
        for(const spec of JA_EMBLEM_CATALOG) {
            const path=parsed?.overrides?.[spec.id]
            if(typeof path==="string" && path.length<4096 && geminiFileType(path))overrides[spec.id]=path
        }
        return {root,overrides}
    }catch{return {root:"",overrides:{}}}
}
export function resolveEmblems(links:EmblemLinks,entries:DiskEntry[]):EmblemResource[]{
    const actual=new Map<string,DiskEntry>()
    for(const e of entries)if(e?.path && !e.isFolder && geminiFileType(e.path))actual.set(normalizeJAContentPath(e.path),e)
    const used=new Set<string>()
    const result:EmblemResource[]=JA_EMBLEM_CATALOG.map(spec=>{
        const expected=links.overrides[spec.id] || (links.root && spec.relativePath ? links.root.replace(/[\\/]$/,"")+"/"+spec.relativePath:"")
        const found=actual.get(normalizeJAContentPath(expected))
        const path=found?.path||""
        if(path)used.add(normalizeJAContentPath(path))
        return {...spec,path,kind:geminiFileType(path),available:!!path}
    })
    if(links.root)for(const [key,entry] of actual){
        if(used.has(key)||!isPathInJACollection(entry.path,links.root))continue
        const root=normalizeJAContentPath(links.root)
        const rel=entry.path.replace(/\\/g,"/").slice(root.length+1)
        const folder=rel.split("/")[0].toLocaleLowerCase()
        const category=({"aventureros":"Aventureros","conquistadores":"Conquistadores","guias mayores":"Guías Mayores","guías mayores":"Guías Mayores","ja":"JA y Líderes Juveniles","bandera mexicana":"México"} as Record<string,string>)[folder]||"Otros recursos"
        result.push({id:"extra:"+key,category,title:entry.name||entry.path.split(/[\\/]/).pop()||entry.path,relativePath:rel,path:entry.path,kind:geminiFileType(entry.path),available:true,extra:true})
    }
    return result
}
export const emblemSearch=(items:EmblemResource[],category:string,query:string)=>{
    const n=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es")
    const terms=n(query).trim().split(/\s+/).filter(Boolean)
    return items.filter(x=>(category==="Todos"||x.category===category)&&terms.every(t=>n(x.title+" "+x.category+" "+x.relativePath).includes(t)))
}
