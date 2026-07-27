export type Course={
    id:number;
    img_src?:string;
    title:string;
    description:string;
    teacher:string;
    student_count:number;
    time:string;
    course_cost?:number;
    discount?:number;
    rate?:number;
    category:string;
    created_at:string;
}