import { createContext, useReducer, ReactNode, Dispatch } from "react";
import { ContentState, ContentDataType } from "@/Navigation/types";
import { data } from "@/utils/dummyData";

type ContentAction =
	| { type: "SET_DATA"; payload: ContentState["data"] }
	| { type: "UPDATE_BOARD"; payload: string }
	| { type: "UPDATE_CLASS"; payload: string }
	| { type: "SET_CONTENT"; payload: ContentDataType };

const defaultValue: ContentState = {
	fetched: false,
	data: {
		Class: "",
		board: "",
		contentData: data,
	},
};

const ContentContext = createContext<{
	content: ContentState;
	Dispatch: Dispatch<ContentAction>;
}>({
	content: defaultValue,
	Dispatch: () => undefined,
});

const ContentProvider = ({ children }: { children: ReactNode }) => {
	const reducer = (
		state: ContentState,
		action: ContentAction
	): ContentState => {
		switch (action.type) {
			case "SET_DATA":
				return { ...state, data: action.payload, fetched: true };
			case "UPDATE_BOARD":
				return {
					...state,
					data: { ...state.data, board: action.payload },
				};
			case "UPDATE_CLASS":
				return {
					...state,
					data: { ...state.data, Class: action.payload },
				};
			case "SET_CONTENT":
				console.log("content updated", action.payload);
				return {
					...state,
					data: { ...state.data, contentData: action.payload },
				};
			default:
				return state;
		}
	};

	const [content, Dispatch] = useReducer(reducer, defaultValue);

	return (
		<ContentContext.Provider value={{ content, Dispatch }}>
			{children}
		</ContentContext.Provider>
	);
};

export { ContentContext, ContentProvider };
