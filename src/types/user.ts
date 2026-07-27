export type Role="teacher" | "child" | "parent" | "Admin" | string;

export type User={
    username:string;
    phone_number:string;
    role:Role;
}