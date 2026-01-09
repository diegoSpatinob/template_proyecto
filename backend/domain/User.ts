export interface UserProps {
    role_id: string;
    full_name: string;
    email: string;
}

export class User {
    public readonly role_id: string;
    public readonly full_name: string;
    public readonly email: string;

    constructor({ role_id, full_name, email }: UserProps) {
        this.role_id = role_id;
        this.full_name = full_name;
        this.email = email;
    }
}
