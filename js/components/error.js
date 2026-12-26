export function showError(message) {
    const errorWrapp = document.createElement('div');
    errorWrapp.classList.add('error');
    errorWrapp.textContent = message;

    return errorWrapp;
}