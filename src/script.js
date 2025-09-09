let page = 0;
// let perpage = 4;
// let startindex = page * perpage;
// let endindex = startindex + perpage;

for (let i = 0; i < 5; i++) {
  let perpage = 5;
  let startindex = i * perpage;
  let endindex = startindex + perpage;
  console.log(startindex, endindex);
  console.log(i+1)
}
