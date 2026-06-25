export type Role="teacher" | "child" | "parent" | string;

export type User={
    username:string;
    phone_number:string;
    role:Role;
}