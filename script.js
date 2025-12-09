document.getElementById('year').textContent = new Date().getFullYear();
const WA_NUMBER = '919301207550';

document.getElementById('full-book').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;
  const occasion = document.getElementById('occasion').value.trim();
  const note = document.getElementById('note').value.trim();
  const msg = `Hi Oneight Cafe, I would like to book a table.%0AName: ${name}%0APhone: ${phone}%0ADate: ${date}%0ATime: ${time}%0AGuests: ${guests}%0AOccasion: ${occasion}%0ARequest: ${note}`;
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
});
