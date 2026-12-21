let body = $response.body;
try {
  let obj = JSON.parse(body);
  obj.result = 1;
  obj.data = "";
  body = JSON.stringify(obj);
} catch (e) {}
$done({ body });
