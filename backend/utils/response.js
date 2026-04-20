export const sendSuccess = (res, data = {}, message = "success") => {
    res.status(200).json({ message, data });
};

export const sendError = (res, message = "Error", code = 400) => {
    res.status(code).json({ message });

};