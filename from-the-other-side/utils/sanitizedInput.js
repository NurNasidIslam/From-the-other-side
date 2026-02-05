import sanitizeHtml from "sanitize-html";

export function sanitizedInput(data){

    const sanitizedData = {}

    for (const [key, value] of Object.entries(data)) {
        if (typeof value === String) {
            sanitizedData[key] = sanitizeHtml(value, { allowedTags: ['b'], allowedAttributes: {}})
        } else {
            sanitizedData[key] = value
        }
    }

    return sanitizedData
}