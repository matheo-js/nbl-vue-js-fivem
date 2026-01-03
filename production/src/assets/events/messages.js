const handlers = {
    
    'init-clothes': (data) => {
        console.log('x', data)
    },

    'update': (data) => {

    }

}


window.addEventListener('message', (e) => {
    const { action, data } = e.data || {}
    if (handlers[action]) handlers[action](data)
})



window.postMessage({
    
    action : 'init-clothes', 
    
    data : {
        name : 'test'
    }

}, '*')