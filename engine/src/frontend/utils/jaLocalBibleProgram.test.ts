import { describe, expect, it } from "vitest"
import { snapshotLocalBible, canFollowLocalBible } from "./jaLocalBibleProgram"
import type { OutData } from "../../types/Output"
describe("Programa bíblico local",()=>{
    const draft:OutData={slide:{id:"temp",categoryId:"rv1909",tempItems:[]}}
    it("publica una copia independiente de la vista previa",()=>{
        const result=snapshotLocalBible(draft,"rv1909","Génesis 1:1")
        expect(result.out).not.toBe(draft)
        expect(result.out.slide).not.toBe(draft.slide)
        expect(result.out.slide?.categoryId).toBe("rv1909")
        expect(result.following).toBe(true)
    })
    it("no sigue sin publicación, con destino físico, otra versión o bloqueo",()=>{
        const p=snapshotLocalBible(draft,"rv1909","Génesis 1:1")
        expect(canFollowLocalBible(null,0,"rv1909",false)).toBe(false)
        expect(canFollowLocalBible(p,0,"rv1909",false)).toBe(true)
        expect(canFollowLocalBible(p,1,"rv1909",false)).toBe(false)
        expect(canFollowLocalBible(p,0,"nvi",false)).toBe(false)
        expect(canFollowLocalBible(p,0,"rv1909",true)).toBe(false)
        expect(canFollowLocalBible({...p,following:false},0,"rv1909",false)).toBe(false)
        expect(canFollowLocalBible({...p,out:{slide:null}},0,"rv1909",false)).toBe(false)
    })
})
