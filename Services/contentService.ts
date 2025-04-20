import { getResquest } from "./apiService";
import { ContentState } from "@/Store/ContentProvided";
import { GET_CONTENT_URL } from "@/constants/Properties";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const getContent = async (content: ContentState) => {
    try {
        const boardType: string = content.data.board;
        const classId: string = content.data.Class.split("Class")[1].trim();

        const params = new URLSearchParams({
            orgId: "ABC123",
            boardType: boardType,
            classId: classId
        })
        console.log("content API request data: ", params);
        const response = await getResquest(`${GET_CONTENT_URL}?${params}`)
        console.log("content API request with params:", `${GET_CONTENT_URL}${params}`);
        await AsyncStorage.setItem('classKey', `${boardType}#${classId}`)

        return response.data.data;
    } catch (error) {
        console.error("get content API call failed: ",error)
    }
}

export const loadContent = async (classKey: string) => {
    try {

        const boardType: string = classKey.split('#')[0];
        const classId: string = classKey.split('#')[1];

        const params = new URLSearchParams({
            orgId: "ABC123",
            boardType: boardType,
            classId: classId
        })
        console.log("content load API request data: ", params);
        const response = await getResquest(`${GET_CONTENT_URL}?${params}`)
        console.log("content load API request with params:", `${GET_CONTENT_URL}${params}`);

        return response.data;
    } catch (error) {
        console.error("get content API call failed: ",error)
    }
}