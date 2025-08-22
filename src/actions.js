//counter action:-

export const increment = (value) => ({
    type: "INCREMENT",
    payload: value
});

export const decrement = (value) => ({
    type: "DECREMENT",
    payload: value
});


//user action:-

export const setName = (name) => ({
    type: "SET-NAME",
    payload: name
});