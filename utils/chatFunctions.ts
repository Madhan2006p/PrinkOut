//import TTSService from "../../Services/TTSService.js"
import textService from "../Services/textService";

function appendMessage(field: "text" | "audio", data: string, setMessages: any, id = 2){

    const Message = {
        _id: Math.random().toString(),
        text: field === "text" ? data : "",
        audio: field === "audio" ? data : "", 
        createdAt: new Date(),
        user: {
        _id: id,
        name: 'User',
        },
    }

    setMessages((prevMessages: any) => [Message, ...prevMessages])
}

export const onSend = async (newMessage: any, setMessages: any) => {
    try{

        const userMessageText = newMessage[0].text;
        const prompt = "You are an experienced teacher teaching a Class 5 student the science subject, focusing on the chapter Body Movements. "
        + "During the lesson, the student interrupts with a doubt. Your task is to address the student's question in a clear, simple, and"
        + " easy-to-understand manner, ensuring that the explanation is relatable for a young learner. Dont give bullet points and give the "
            + "response in paragraphs. The doubt is "
        console.log(userMessageText);
        await appendMessage("text", userMessageText, setMessages, 1);
        const question = prompt + userMessageText;
        const reply = await textService(question);
        await appendMessage("text", reply.text, setMessages);
        await appendMessage("audio", reply.uri, setMessages);

        /* We can activate the below lines once the TTSService is implemented. 
        Currently it does not produce any uri
        
        const audioReplyURI = await TTSService(reply);
        await appendMessage("audio", audioReplyURI, setMessages);
        */

    }catch(error){
        console.log("Error while sending text question to AI :", error);
    }
}

export const onSendAudio = async(uri: string, setMessages: any) => {
    try{
        await appendMessage("audio", uri, setMessages, 1);
        //later we can implement sending audio message to server here. 
    }catch(error){
        console.log("Error while sending audio question to AI :", error);
    }
}