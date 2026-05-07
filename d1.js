const displayContainer = document.getElementById('display-container');
const questionsList = document.getElementById('questions-list');
const newBtn = document.getElementById('new-question-btn');
const qFormTemplate = document.getElementById('question-form-template');
const rViewTemplate = document.getElementById('response-view-template');

let questions = [];

function showQuestionForm() {
    displayContainer.innerHTML = '';
    const clone = qFormTemplate.content.cloneNode(true);
    const form = clone.querySelector('#question-form');

    form.onsubmit = (e) => {
        e.preventDefault();
        const newQ = {
            id: Date.now(),
            subject: form.subject.value,
            text: form.question.value,
            responses: []
        };
        questions.push(newQ);
        renderQuestionList();
        form.reset();
    };
    displayContainer.appendChild(clone);
}

function renderQuestionList() {
    questionsList.innerHTML = '';
    questions.forEach(q => {
        const div = document.createElement('div');
        div.className = 'question-item';
        div.innerHTML = `<h4>${q.subject}</h4><p>${q.text.substring(0, 50)}...</p>`;
        div.onclick = () => showResponseView(q);
        questionsList.appendChild(div);
    });
}

function showResponseView(q) {
    displayContainer.innerHTML = '';
    const clone = rViewTemplate.content.cloneNode(true);

    clone.querySelector('#view-subject').innerText = q.subject;
    clone.querySelector('#view-question').innerText = q.text;

    const rList = clone.querySelector('#responses-list');
    const renderResponses = () => {
        rList.innerHTML = '';
        q.responses.forEach(r => {
            const rDiv = document.createElement('div');
            rDiv.className = 'response-item';
            rDiv.innerHTML = `<strong>${r.name}</strong><p>${r.comment}</p>`;
            rList.appendChild(rDiv);
        });
    };
    renderResponses();

    clone.querySelector('#response-form').onsubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        q.responses.push({ name: form['responder-name'].value, comment: form['responder-comment'].value });
        renderResponses();
        form.reset();
    };

    clone.querySelector('#resolve-btn').onclick = () => {
        questions = questions.filter(item => item.id !== q.id);
        renderQuestionList();
        showQuestionForm();
    };

    displayContainer.appendChild(clone);
}

newBtn.onclick = showQuestionForm;
showQuestionForm();