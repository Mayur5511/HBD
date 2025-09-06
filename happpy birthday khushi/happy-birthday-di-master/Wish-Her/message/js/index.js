this.$dom = {};
this.$dom.animatedText = document.createElement('div');
this.text = "Happy Birthday Khushi! 🎉 You are one of the most amazing friends in my life, and I’m really glad to have you. On your special day, I just wish you endless happiness, laughter, and success in everything you do. May your day be full of surprises, smiles, and all the things that make you happiest. Keep shining and never stop being the wonderful person you are. \nOnce again, Happy Birthday Khushi! 🥳";

this.$dom.container = document.getElementById('container');
this.$dom.container.appendChild(this.$dom.animatedText);
animateText();
function animateText(){
	var arrayOfLetters = this.text.split("");
	var animatedSpan = [];
	arrayOfLetters.forEach(function(item){
		var span = document.createElement('span');
		span.innerHTML = item;
		animatedSpan.push(span);
		span.style.opacity = 0;
		span.style.color = 'white';
		this.$dom.animatedText.appendChild(span);
	});
	TweenMax.staggerTo(animatedSpan, .2,{
		opacity : 1,
		delay : 1
	},0.15);
}
