const { readFile, writeFile } = require('fs')

readFile('./content/first.txt', 'utf8', (err, result) => {
    if (err) {
        return console.error(err)
    }

    const first = result
    readFile('./content/second.txt', 'utf8', (err, result) => {

        if (err) {
            return console.error(err)
        }
        const second = result

        writeFile('./content/result.txt', `Added first ${first}\n and second ${second}`, (err, result) => {
            if (err) {
                return console.error(err)
            }
            console.log(result)
        })

    })
})