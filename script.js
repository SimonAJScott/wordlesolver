document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".grid-row").forEach((row) => {
        const inputs = row.querySelectorAll('.color-square')
        const backButton = row.querySelectorAll('.back-button')
        inputs.forEach(input => {
            input.addEventListener('click', () => {
                const colors = ['rgb(120, 126, 126)', 'rgb(107, 170, 100)', 'rgb(201, 180, 89)']
                let currentColor = window.getComputedStyle(input).backgroundColor
                let nextIndex = colors.indexOf(currentColor) + 1
                if (nextIndex >= colors.length || nextIndex === -1) {
                    nextIndex = 0;
                }
                input.style.backgroundColor = colors[nextIndex]
            });






            input.addEventListener('input', () => {
                console.log("got here")
                let currentVisibility = window.getComputedStyle(backButton).visibility
                inputs.forEach(checkingValueInput => {

                });



                const hasValue = Array.from(inputs).some(i => i.value.trim() !== '');
                button.style.visibility = hasValue ? 'visible' : 'hidden';
            })
        });
    });



});
