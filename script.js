// Grab DOM elements
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const list = document.querySelector('#task-list');

console.log({ form, input, addBtn, list });
// Add task flow
form.addEventListener('submit', function(e) {
	e.preventDefault();
	const text = input.value.trim();
	if (!text) return;
	const li = document.createElement('li');
	li.innerHTML = `
		<input type="checkbox" aria-label="Mark done">
		<span>${text}</span>
		<button class="delete-btn" aria-label="Delete task">Delete</button>
	`;
	list.appendChild(li);
	input.value = '';
	input.focus();
});
