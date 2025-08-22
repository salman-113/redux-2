export const userReducer = (state = { name: "" }, action) => {
    switch (action.type) {
        case "SET-NAME":
            return { ...state, name: action.payload };
        default:
            return state;
    }
};