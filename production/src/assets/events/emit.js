export const sendData = async (action, data) => {
    const response = await fetch(`https://nui/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
 
    return response.json()
}