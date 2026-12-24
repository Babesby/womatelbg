// Count instructional prose, not lesson titles, videos, activities or metadata.
export const LONG_LESSON_WORDS=300;
export function lessonWordCount(lesson){
 return (Array.isArray(lesson?.body)?lesson.body:[lesson?.body]).filter(x=>typeof x==='string').join(' ').replace(/https?:\/\/\S+/g,' ').replace(/[^\p{L}\p{N}'’-]+/gu,' ').trim().split(/\s+/).filter(Boolean).length;
}
export function isLongLesson(lesson){return lessonWordCount(lesson)>=LONG_LESSON_WORDS;}
