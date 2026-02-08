export const fetchAuthUser = async () => {
    try {
        const token = localStorage.getItem("accessToken")
        const res = await fetch("/api/boards",{
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = await res.json()
        
        if (data.error) {
            return null
        }
        if (!res.ok) {
            throw new Error(data.error || "Something went wrong")
        }
        return data
    } catch (error) {
        throw new Error(error)
    }
}

export const fetchWorkspaces = async () => {
    try {
        const token = localStorage.getItem("accessToken")
        const res = await fetch("/api/boards", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = await res.json()

        if (data.error) {
            return null
        }
        if (!res.ok) {
            throw new Error(data.error || "Something went wrong")
        }
        return data
    } catch (error) {
        throw new Error(error)
    }
}

export const fetchCards = async (boardId) => {
    try {
        const token = localStorage.getItem("accessToken")
        const res = await fetch(`/api/boards/${boardId}/cards`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const data = await res.json()

        if (data.error) {
            return null
        }
        if (!res.ok) {
            throw new Error(data.error || "Something went wrong")
        }

        return data
    } catch (error) {
        throw new Error(error)
    }
}

export const fetchTasks = async ({boardId, cardId}) => {
    try {
        const token = localStorage.getItem("accessToken")
        const res = await fetch(`/api/boards/${boardId}/cards/${cardId}/tasks`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const data = await res.json()

        if (data.error) {
            return null
        }
        if (!res.ok) {
            throw new Error(data.error || "Something went wrong")
        }

        return data
    } catch (error) {
        throw new Error(error)
    }
}