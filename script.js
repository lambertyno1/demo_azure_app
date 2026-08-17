// Wait for the HTML elements to load fully
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('clickBtn');
    const counterDisplay = document.getElementById('counter');
    let count = 0;

    // Add click event listener to the button
    button.addEventListener('click', () => {
        count++;
        counterDisplay.textContent = count;
        
        // Add a brief animation effect
        counterDisplay.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterDisplay.style.transform = 'scale(1)';
        }, 100);
    });
});