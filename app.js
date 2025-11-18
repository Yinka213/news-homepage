const toggleBtn = document.querySelector('.toggle_btn');
const closeBtn = document.querySelector('.toggle_btn_close');
const dropDownMenu = document.querySelector('.dropdown_menu');

toggleBtn.addEventListener('click', () => {
  dropDownMenu.classList.add('open');
  toggleBtn.style.display = 'none';
  closeBtn.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  dropDownMenu.classList.remove('open');
  closeBtn.style.display = 'none';
  toggleBtn.style.display = 'block';
});
