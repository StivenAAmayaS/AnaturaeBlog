import Quill from "quill";

export const imageHandler = function (this: any) {


  const input = document.createElement('input');
  input.setAttribute('type', 'file'); // or input.type = "input"
  input.setAttribute('accept', 'image/*');  // or input.accept = "image/*"
  input.click();



  input.onchange = async () => {
    const file = input.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const range = this.quill.getSelection(true);

        // const html = `
        //   <p class="image-container" style="background-color: #fff; padding: 10px;">
        //     <img src="${reader.result}" alt="imagen insertada" style="max-width: 10%; height: auto;" />
        //   </p>
        // `;


        // this.quill.insertText(range.index, '\n');
        this.quill.insertEmbed(range.index, 'image', reader.result);

        // this.quill.clipboard.dangerouslyPasteHTML(range.index, html);
        this.quill.insertText(range.index + 1, '\n');
        this.quill.setSelection(range.index + 2);
      };
      reader.readAsDataURL(file);
    }
  };
};
