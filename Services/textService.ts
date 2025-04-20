import * as FileSystem from "expo-file-system"
import { postResquest } from "./apiService";

// function blobToBase64(blob: any) {
//     return new Promise((resolve, reject) => {
//         const reader = new FileReader();
//         reader.onloadend = () => resolve(reader.result?.toString().split(',')[1] || '');
//         reader.onerror = reject;
//         reader.readAsDataURL(blob); // Convert Blob to Data URL
//     });
// }

const textService = async(question: string) => {
    try {
        if(question === undefined)
            throw new Error("question is undefined, check before passing")
        //console.log("question: ", question);
        const data: any = { 
            "prompt" : question.toString(),
            "model" : "gpt-4o-mini",
            "max_tokens" : 150,
            "service": "gtts", //gtts
            "tts": "True"
        }

        // //test url foor testing
        // const url = "https://genaiservice.onrender.com/api/generate_test"
        // change to this url for prod
        const url = "https://genaiservice.onrender.com/api/generate"
        console.log("data: ", data.prompt);
        const postResponse: any = await postResquest(url, data, {
            responseType: 'json',
          });
        const { response, audio_base64 } = postResponse.data
        console.log("response_text", response);


        const fileUri: string = FileSystem.documentDirectory + 'audio.mp3';
        await FileSystem.writeAsStringAsync(fileUri, audio_base64, {
        encoding: FileSystem.EncodingType.Base64,
        });
        console.log("Audio", fileUri);

        return {
            uri: fileUri, 
            text: response
        };
    }
    catch(error){
        console.log("error while calling text service", error);
    }
}

export default textService;