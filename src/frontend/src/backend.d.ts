import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Registration {
    name: string;
    email: string;
    whatsappNumber: string;
    registeredAt: Time;
}
export type Time = bigint;
export interface backendInterface {
    getAllRegistrations(): Promise<Array<Registration>>;
    register(name: string, email: string, whatsappNumber: string): Promise<void>;
}
