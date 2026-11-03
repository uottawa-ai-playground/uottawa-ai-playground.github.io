window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  navigator.clipboard.writeText(`Can you send me a daily newsletter about world news where I get the most important topic of the day: send it to me on ChatGPT at 10:00 am Eastern Standard Time on a daily basis.`);
}

window.Script2 = function()
{
  navigator.clipboard.writeText(`Can you give me a daily personal motivational message that is different every day, that will resonate with me and will get me going for work every morning at 10:00 am Eastern Standard Time please.`);
}

window.Script3 = function()
{
  navigator.clipboard.writeText(`Researchers compared the effect of coffee vs no coffee on reaction time in 20 participants. Reaction time was measured before and after consumption. A significant improvement was found in the coffee group (p < 0.05).`);
}

window.Script4 = function()
{
  navigator.clipboard.writeText(`Based only on this description, what statistical test do you think the researchers used? Explain why.`);
}

window.Script5 = function()
{
  navigator.clipboard.writeText(`Now pretend you are the researcher. What would the dataset probably look like? Create a sample table of the data.`);
}

};
