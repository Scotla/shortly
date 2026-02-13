const input = document.getElementById('link-input')
const linkForm = document.getElementById('link-form')
const errMsg = document.getElementById('err-msg')

const btn = document.getElementById('menu-btn')
const menu = document.getElementById('menu')

btn.addEventListener('click', toggleNavMenu)

function toggleNavMenu() {
    btn.classList.toggle('open')
    menu.classList.toggle('flex')
    menu.classList.toggle('hidden')
}

linkForm.addEventListener('submit', formSubmit)

function isValidURL(url) {
    const pattern = new RegExp(
        "^" +
        // protocol
        "(https?:\\/\\/|ftp:\\/\\/)" +
        // optional www
        "(www\\.)?" +
        // domain name and extension
        "([a-zA-Z0-9\\-]+\\.)+[a-zA-Z]{2,}" +
        // optional port
        "(:\\d+)?" +
        // optional path
        "(\\/[-a-zA-Z0-9%_.~+]*)*" +
        // optional query string
        "(\\?[;&a-zA-Z0-9%_.~+=-]*)?" +
        // optional fragment
        "(\\#[-a-zA-Z0-9_]*)?" +
        "$"
    );
    return pattern.test(url)
}

function formSubmit(e) {
    e.preventDefault()
    console.log(input.value)

    if (input.value === '') {
        errMsg.innerHTML = 'Please enter something'
        input.classList.add('border-red')
    } else if (!isValidURL(input.value)) {
        errMsg.innerHTML = 'Please enter a valid url'
        input.classList.add('border-red')
    } else {
        errMsg.innerHTML = ''
        input.classList.remove('border-red')
        alert('success')
    }
}