import React, { createContext, Dispatch, ReactNode, useReducer } from "react";
import { AVPlaybackSource } from "expo-av";

type SelectedVideo = {
	description?: string,
	name?: string,
	Resources?: {
		source?: AVPlaybackSource
	}
};

type State = {
	title: string;
	previousTitle: string[];
	content: any[];
	previousContent: any[];
	videoContent: {
		selectedVideo: SelectedVideo,
		list: any[]
	} | undefined;
};

type Action = { type: string; payload: any };

const defaultContent: State = {
	title: "Your Subjects",
	content: [],
	previousTitle: [],
	previousContent: [],
	videoContent: undefined
};

const DisplayContext = createContext<{
	title: string;
	content: any[];
	previousTitle: string[];
	previousContent: any[];
	videoContent: {
		selectedVideo: SelectedVideo,
		list: any[]
	} | undefined;
	Dispatch: Dispatch<Action>;
}>({
	title: defaultContent.title,
	content: defaultContent.content,
	previousTitle: defaultContent.previousTitle,
	previousContent: defaultContent.previousContent,
	videoContent: defaultContent.videoContent,
	Dispatch: () => undefined,
});

const reducer = (state: State, action: Action): State => {
	switch (action.type) {
		case "ALL_SUBJECTS":
			return {
				...state,
				previousTitle: [...state.previousTitle, state.title],
				title: action.payload,
			};
		case "GO_BACK":
			return {
				...state,
				previousTitle: [
					...state.previousTitle.slice(
						0,
						state.previousTitle.length - 1
					),
				],
				title: state.previousTitle[state.previousTitle.length - 1],
				previousContent: [
					...state.previousContent.slice(
						0,
						state.previousContent.length - 1
					),
				],
				content:
					state.previousContent[state.previousContent.length - 1],
			};
		case "SELECT":
			return {
				...state,
				previousTitle: [...state.previousTitle, state.title],
				title: action.payload.title,
				content: action.payload.content,
				previousContent: [...state.previousContent, state.content],
			};
		case "VIDEO": 
			return {
				...state,
				videoContent: {
					selectedVideo: action.payload.content[0],
					list: action.payload.content
				}
			}
		case "CHANGE_VIDEO": 
			return {
				...state,
				videoContent: {
					...state.videoContent,
					selectedVideo: action.payload
				}
			}
		default:
			return state;
	}
};

// Provider component
const DisplayProvider = ({ children }: { children: ReactNode }) => {
	const [state, Dispatch] = useReducer(reducer, defaultContent);

	return (
		<DisplayContext.Provider
			value={{
				title: state.title,
				content: state.content,
				previousTitle: state.previousTitle,
				previousContent: state.previousContent,
				videoContent: state.videoContent,
				Dispatch,
			}}
		>
			{children}
		</DisplayContext.Provider>
	);
};

export { DisplayContext, DisplayProvider };
