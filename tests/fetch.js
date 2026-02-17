fetch("http://localhost:3000")
    .then(re => {return re.json()})
    .then(jsond => console.log(jsond))
    .catch(error => console.error(error))