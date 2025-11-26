const btnOpen = document.querySelector('.btnOpen')

function createModal(){
    const modalDiv = document.createElement("div");
    const modalForm = document.createElement("form");
    const btnClose = document.createElement("button");
    const h3 = document.createElement("h3");
    const img = document.createElement('img')
    const btnSubmit = document.createElement('button');
    const labelName = document.createElement('label')
    const inputName = document.createElement('input')
    const labelTel = document.createElement('label')
    const inputTel = document.createElement('input')
    const labelEmail = document.createElement('label')
    const inputEmail = document.createElement('input')
    const labelCompany = document.createElement('label')
    const inputCompany = document.createElement('input')
    const divForLabelInput = document.createElement('div')
    const imagePlusForm = document.createElement('div')

    h3.innerText = 'Отправить данные';
    btnClose.innerText = "Close Modal";
    img.src = './cat.png';
    labelName.innerText= 'Имя пользователя'
    labelTel.innerText = 'Телефон'
    labelEmail.innerText = 'Почта'
    labelCompany.innerText = 'Компания'
    
    
    modalDiv.classList.add("modal");
    modalDiv.classList.add("active");
    modalForm.classList.add("modal_content");
    btnClose.classList.add("btnClose");
    btnOpen.classList.add("btnOpen");
    btnSubmit.classList.add('btnSubmit')
    h3.classList.add('h3')
    img.classList.add('image')
    inputName.classList.add('input')
    inputTel.classList.add('input')
    inputEmail.classList.add('input')
    inputCompany.classList.add('input')
    labelName.classList.add('label')
    labelTel.classList.add('label')
    labelEmail.classList.add('label')
    labelCompany.classList.add('label')
    divForLabelInput.classList.add('divForLabelInput')
    imagePlusForm.classList.add('imagePlusForm')

    btnSubmit.innerText = 'Submit';
    btnSubmit.type = 'submit';

    // InputDeviceInfo.value= event EventTarget.value

    divForLabelInput.append(labelName,inputName,labelTel,inputTel,labelEmail,inputEmail,labelCompany,inputCompany,btnSubmit)
    imagePlusForm.append(img,divForLabelInput)
    modalForm.append(btnClose,h3,imagePlusForm);
    modalDiv.append(modalForm);
    document.body.append(modalDiv);

    btnClose.addEventListener('click', () => {
    modalDiv.remove();
  })

    modalDiv.addEventListener("click", (event) => {
    if (event.target === modalDiv) modalDiv.remove();
  });
}


btnOpen.addEventListener("click", () => {
  createModal();
});