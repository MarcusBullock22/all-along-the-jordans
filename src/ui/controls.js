const helpDialog = get("help");
get("guide").onclick = () => helpDialog.showModal();
get("resume").onclick = () => helpDialog.close();
helpDialog.onclose = () => get("guide").focus({ preventScroll: true });

get("reset").onclick = () => {
  if (!busy && confirm("Return to the prologue and start over?")) startStory();
};
document.addEventListener("keydown", (e) => {
  if (get("help").open) return;
  if (!busy && !e.repeat && /^[1-4]$/.test(e.key))
    get("actions").children[Number(e.key) - 1]?.click();
});
