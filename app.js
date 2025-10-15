const button = document.querySelector(`.dice__container`);
const advNum = document.querySelector(`.advice__number`);
const adviceMessage = document.querySelector(`p`);

button.addEventListener(`click`, async () => {
    const adviceData = await axios.get(`https://api.adviceslip.com/advice`);
    const adviceID = adviceData.data.slip.id;
    const advice = adviceData.data.slip.advice;

    advNum.textContent = `ADVICE #${adviceID}`;
    adviceMessage.textContent = `"${advice}"`;
})

