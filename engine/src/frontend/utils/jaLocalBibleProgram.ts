import type { OutData } from "../../types/Output"
export const JA_LOCAL_BIBLE_ID = "ja-console-bible-local"
export type LocalBibleProgram = {out:OutData;version:string;reference:string;following:boolean;black:boolean}
export function snapshotLocalBible(out:OutData,version:string,reference:string):LocalBibleProgram {
    return {out:JSON.parse(JSON.stringify(out)) as OutData,version,reference,following:true,black:false}
}
export function canFollowLocalBible(program:LocalBibleProgram|null,externalCount:number,version:string,locked:boolean):boolean {
    return externalCount===0 && !locked && !!program?.following && !!program.out.slide && program.version===version
}
