// src/types/index.ts

export interface NameGeneratorOptions {
    length?: number;
    includeMiddleName?: boolean;
    numberOfNames?: number;
}

export interface ChineseName {
    firstName: string;
    lastName: string;
}

export interface GeneratedName {
    name: string;
    options: NameGeneratorOptions;
}

export interface UserPreference {
    preferredLanguage?: string;
    nameGenerationOptions?: NameGeneratorOptions;
}