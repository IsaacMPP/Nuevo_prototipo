import {describe,it,expect} from "vitest"
import { JA_EMBLEM_CATALOG,resolveEmblems,readEmblemLinks,emblemSearch } from "./jaEmblems"
describe("Biblioteca emblemas",()=>{
 const root="C:\\Recursos JA"
 const path=root+"\\AVENTUREROS\\voto aventureros.png"
 it("conserva el inventario de 22 archivos y cinco referencias sin archivo",()=>{
  expect(JA_EMBLEM_CATALOG).toHaveLength(27)
  expect(JA_EMBLEM_CATALOG.filter(x=>x.relativePath)).toHaveLength(22)
  expect(resolveEmblems({root,overrides:{}},[]).every(x=>!x.available)).toBe(true)
 })
 it("resuelve el archivo real con separadores Windows y sin inventar otros",()=>{
  const found=resolveEmblems({root,overrides:{}},[{path,name:"voto aventureros.png"}])
  expect(found.find(x=>x.id==="av.voto")?.path).toBe(path)
  expect(found.filter(x=>x.available)).toHaveLength(1)
  expect(emblemSearch(found,"Aventureros","VOTO")).toHaveLength(1)
 })
 it("vincula faltantes por ID explícito y excluye archivos de carpetas hermanas",()=>{
  const manual="D:\\Marchas\\Toque.mp3"
  const extra=root+"\\JA\\Logo.png"
  const other=root+"2\\Logo.png"
  const entries=[{path:manual,name:"Toque.mp3"},{path:extra,name:"Logo.png"},{path:other,name:"Logo.png"}]
  const found=resolveEmblems({root,overrides:{"mx.toque":manual}},entries)
  expect(found.find(x=>x.id==="mx.toque")?.path).toBe(manual)
  expect(found.filter(x=>x.extra).map(x=>x.path)).toEqual([extra])
  expect(readEmblemLinks(JSON.stringify({root,overrides:{"mx.toque":manual,unknown:other}})).overrides).toEqual({"mx.toque":manual})
  expect(resolveEmblems({root,overrides:{"mx.toque":manual}},[]).find(x=>x.id==="mx.toque")?.available).toBe(false)
 })
})
