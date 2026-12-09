export interface StudentData {
    id?: number;
    firstName?: string;
    lastName?: string;
    age?: number;
    gender?: string;
    email?: string;
    isActive?: boolean;
    major?: string;
    gpa?: number;
    courses?: string[];

    }

    export interface TableColumn {
        field?: string;
        header?: string;
        width?: string;
    }
