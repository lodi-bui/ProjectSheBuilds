// utils/api.js
export async function uploadFileToAPI(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("https://q3oo2zj835.execute-api.us-east-1.amazonaws.com/prod/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error("Upload failed: " + message);
  }

  return res.json();
}
