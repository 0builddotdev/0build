const palette = document.querySelector('#cmd-triggers');

await palette.show(); // open, remembering the current focus for restore
await palette.hide(); // close and restore focus
await palette.toggle(); // flip the open state