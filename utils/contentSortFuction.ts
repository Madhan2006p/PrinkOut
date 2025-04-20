interface BaseEntity {
    PK: string;
    SK: string;
    entity: "SUBJECT" | "TOPIC" | "SUBTOPIC" | "CHAPTER";
    Attributes: object;
}

interface SubTopic extends BaseEntity {
    entity: "SUBTOPIC";
}

interface Topic extends BaseEntity {
    entity: "TOPIC";
    subTopics: SubTopic[];
}

interface Chapter extends BaseEntity {
    entity: "CHAPTER";
    topics: Topic[];
}

interface Subject extends BaseEntity {
    entity: "SUBJECT";
    chapters: Chapter[];
}

interface ContentData {
    Subjects: Subject[];
    Topics: Topic[];
    Chapters: Chapter[];
    SubTopics: SubTopic[];
    entityMap: undefined | Map<string, any>;
}

export const sortContent = (data: BaseEntity[]): ContentData => {
    const entityMap = new Map<string, any>();
    const groupedData: ContentData = {
        Subjects: [],
        Topics: [],
        Chapters: [],
        SubTopics: [],
        entityMap,
    };

    data.forEach((item) => {
        switch (item.entity) {
            case "SUBJECT": {
                const subject: Subject = { ...item, chapters: [] };
                groupedData.Subjects.push(subject);
                entityMap.set(item.SK, subject);
                break;
            }
            case "CHAPTER": {
                const chapter: Chapter = { ...item, topics: [] };
                groupedData.Chapters.push(chapter);
                entityMap.set(item.SK, chapter);
                break;
            }
            case "TOPIC": {
                const topic: Topic = { ...item, subTopics: [] };
                groupedData.Topics.push(topic);
                entityMap.set(item.SK, topic);
                break;
            }
            case "SUBTOPIC": {
                const subTopic: SubTopic = { ...item };
                groupedData.SubTopics.push(subTopic);
                entityMap.set(item.SK, subTopic);
                break;
            }
        }
    });

    groupedData.SubTopics.forEach((subTopic) => {
        const parentTopic = entityMap.get(subTopic.SK.split("SUBTOPIC#")[0]) as Topic;
        parentTopic ? parentTopic.subTopics.push(subTopic) :
            console.warn(`No parent Topic found for SubTopic with SK: ${subTopic.SK.split("#SUBTOPIC#")[0]}`);
    });

    groupedData.Topics.forEach((topic) => {
        const parentChapter = entityMap.get(topic.SK.split("TOPIC#")[0]) as Chapter;
        parentChapter ? parentChapter.topics.push(topic) :
            console.warn(`No parent Chapter found for Topic with SK: ${topic.SK}`);
    });

    groupedData.Chapters.forEach((chapter) => {
        const parentSubject = entityMap.get(chapter.SK.split("CHAPTER#")[0]) as Subject;
        parentSubject ? parentSubject.chapters.push(chapter) :
            console.warn(`No parent Subject found for Chapter with SK: ${chapter.SK}`);
    });

    return groupedData;
};