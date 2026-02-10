const stars = document.querySelectorAll('.star-rating .star');
const ratingValue = document.getElementById('rating-value');

stars.forEach((star , index) => {
    stars.addEventListner('click' , () => {
        stars.forEach(s => s.classList.remove(,active));
        for( let i = 0 ; i <= index ; i++){
            stars[i].classList.add('active');
        }
        const rating = index + 1 ;
        
    })
    
})

        