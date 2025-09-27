// Switching Tab
function showTab(tab){
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tabs button').forEach(t => t.classList.remove('active'));
    document.getElementById(tab + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

// Run Code
function runCode(){
    const html = document.getElementById('htmlCode').value;
    const css = "<style>" + document.getElementById('cssCode').value + "</style>";
    const js = "<script>" + document.getElementById('jsCode').value + "</script>";

    const output = document.getElementById('output').contentWindow.document;
    output.open();
    output.write(html + css + js);
    output.close();
}

// Clear Code

function clearCode(){
    document.getElementById('htmlCode').value = "";
    document.getElementById('cssCode').value = "";
    document.getElementById('jsCode').value = "";

    const output = document.getElementById('output').contentWindow.document;
    output.open();
    output.write("");
    output.close();
}