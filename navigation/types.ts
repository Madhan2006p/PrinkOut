import { ImageSourcePropType } from 'react-native';

export type SelectedContentType = {
    type: "" | "ALL_SUBJECTS",
    content: object[] | null
};

type EntityKey = "SUBJECT" | "CHAPTER" | "TOPIC" | "SUBTOPIC";

export interface EntityType {
    entity: EntityKey;
    PK: string;
    SK: string;
    child: EntityType[];
    Metadata: {
        name: string;
        image?: string;
    };
    chapters?: EntityType[];
    topics?: EntityType[];
    subtopics?: EntityType[];
}

export interface ContentDataType {
    [key: string]: EntityType[];
}

export interface ContentState {
    fetched: boolean;
    data: {
        Class: string;
        board: string;
        contentData: ContentDataType;
    };
}

export const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
export const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;