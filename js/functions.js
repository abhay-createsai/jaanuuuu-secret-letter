var $window = $(window), gardenCtx, gardenCanvas, $garden, garden;
var messagesShown = false;
var lastViewportWidth = $window.width();

$(function () {
	var $loveHeart = $("#loveHeart");
	var heartW = $loveHeart.width() || 670;
	var heartH = $loveHeart.height() || 625;
	offsetX = heartW / 2;
	offsetY = heartH / 2 - 55;
	$garden = $("#garden");
	gardenCanvas = $garden[0];
	gardenCanvas.width = heartW;
	gardenCanvas.height = heartH;
	gardenCtx = gardenCanvas.getContext("2d");
	gardenCtx.globalCompositeOperation = "lighter";
	garden = new Garden(gardenCtx, gardenCanvas);

	scaleLoveHeart();
	$(window).resize(function () {
		var curW = $window.width();
		if (curW !== lastViewportWidth) {
			lastViewportWidth = curW;
			scaleLoveHeart();
		}
	});

	setInterval(function () {
		if (garden && garden.blooms && garden.blooms.length > 0) {
			garden.render();
		}
	}, Garden.options.growSpeed);
});

function scaleLoveHeart() {
	var $stage = $("#heartStage");
	var $loveHeart = $("#loveHeart");
	if (!$stage.length || !$loveHeart.length) {
		return;
	}
	var baseW = 670;
	var baseH = 625;
	var availableW = Math.min($window.width() - 24, baseW);
	var scale = availableW < baseW ? Math.max(availableW / baseW, 0.42) : 1;

	$loveHeart.css("transform", scale < 1 ? "scale(" + scale + ")" : "none");
	$stage.css({
		width: Math.round(baseW * scale) + "px",
		height: Math.round(baseH * scale) + "px"
	});
}

function getHeartPoint(angle) {
	var t = angle / Math.PI;
	var x = 19.5 * (16 * Math.pow(Math.sin(t), 3));
	var y = -20 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
	return new Array(offsetX + x, offsetY + y);
}

function startHeartAnimation() {
	var interval = 50;
	var angle = 10;
	var heart = new Array();
	var animationTimer = setInterval(function () {
		var bloom = getHeartPoint(angle);
		var draw = true;
		for (var i = 0; i < heart.length; i++) {
			var p = heart[i];
			var distance = Math.sqrt(Math.pow(p[0] - bloom[0], 2) + Math.pow(p[1] - bloom[1], 2));
			if (distance < Garden.options.bloomRadius.max * 1.3) {
				draw = false;
				break;
			}
		}
		if (draw) {
			heart.push(bloom);
			garden.createRandomBloom(bloom[0], bloom[1]);
		}
		if (angle >= 30) {
			clearInterval(animationTimer);
			showMessages();
		} else {
			angle += 0.2;
		}
	}, interval);
}

(function ($) {
	$.fn.typewriter = function () {
		this.each(function () {
			var $ele = $(this), str = $ele.html(), progress = 0;
			$ele.html("");

			var $wrap = $ele.parent(".code-glide-wrap");
			if (!$wrap.length) {
				$ele.wrap('<div class="code-glide-wrap"></div>');
				$wrap = $ele.parent(".code-glide-wrap");
			}

			var currentH = 28;
			var typingDone = false;
			$wrap.css({ overflow: "hidden", height: currentH + "px" });

			function glideHeight() {
				var targetH = $ele.outerHeight(true) || 28;
				var diff = targetH - currentH;
				if (Math.abs(diff) > 0.35) {
					currentH += diff * 0.085;
					$wrap.css("height", currentH.toFixed(1) + "px");
				} else if (typingDone) {
					$wrap.css({ height: "auto", overflow: "visible" });
					return;
				}
				if (typeof requestAnimationFrame === "function") {
					requestAnimationFrame(glideHeight);
				} else {
					setTimeout(glideHeight, 16);
				}
			}
			if (typeof requestAnimationFrame === "function") {
				requestAnimationFrame(glideHeight);
			} else {
				setTimeout(glideHeight, 16);
			}

			var timer = setInterval(function () {
				var current = str.substr(progress, 1);
				if (current === "<") {
					var closeIdx = str.indexOf(">", progress);
					progress = closeIdx !== -1 ? closeIdx + 1 : progress + 1;
				} else if (current === "&") {
					var semiIdx = str.indexOf(";", progress);
					progress = (semiIdx !== -1 && semiIdx - progress <= 10) ? semiIdx + 1 : progress + 1;
				} else {
					progress++;
				}
				if (progress >= str.length) {
					$ele.html(str);
					typingDone = true;
					clearInterval(timer);
				} else {
					$ele.html(str.substring(0, progress) + (progress & 1 ? "_" : ""));
				}
			}, 88);
		});
		return this;
	};
})(jQuery);

function padTwo(num) {
	return num < 10 ? "0" + num : String(num);
}

function updateCountdown(targetMs) {
	var diffSeconds = Math.floor((targetMs - Date.now()) / 1000);
	if (diffSeconds < 0) {
		diffSeconds = 0;
	}

	var days = Math.floor(diffSeconds / 86400);
	var rem = diffSeconds % 86400;
	var hours = Math.floor(rem / 3600);
	rem = rem % 3600;
	var minutes = Math.floor(rem / 60);
	var seconds = rem % 60;

	var result =
		'<span class="clock-unit"><span class="digit">' + days + '</span><span class="clock-label">days</span></span>' +
		'<span class="clock-unit"><span class="digit">' + padTwo(hours) + '</span><span class="clock-label">hours</span></span>' +
		'<span class="clock-unit"><span class="digit">' + padTwo(minutes) + '</span><span class="clock-label">minutes</span></span>' +
		'<span class="clock-unit"><span class="digit">' + padTwo(seconds) + '</span><span class="clock-label">seconds</span></span>';

	$("#elapseClock").html(result);
	return diffSeconds > 0;
}

function showMessages() {
	if (messagesShown) {
		return;
	}
	messagesShown = true;
	adjustWordsPosition();
	$("#messages").fadeIn(2800, function () {
		showLoveU();
	});
}

function adjustWordsPosition() {
	$("#words").css({
		position: "absolute",
		top: "205px",
		left: "135px"
	});
}

function showLoveU() {
	$("#loveu").fadeIn(2000);
}

function validatePassword(passInput) {
	return String(passInput || "").replace(/^\s+|\s+$/g, "") === "279225";
}

var CREATIVE_HINTS = [
	"Not quite, my jaan \u2665 Two dates hold my whole heart: start with the day & month our story began (anniversary), then stitch your birthday right behind it \u2014 written as d-m-m-d with no dashes.",
	"Close, sweetheart \u2665 Picture a tiny 6-digit timeline: first the day & month we became 'us', followed immediately by the month & day the world got its prettiest girl. (No extra zeroes in the middle!)",
	"Almost! Think of it like a love equation: [Our Anniversary] + [Your Birthday] = the key to my letter. Follow d-m-m-d (single-digit months stay single!).",
	"Wait, rewind the calendar \u2665 What day and month did our forever start? Put that first, then celebrate the month and day you were born right after it!",
	"Ooh, getting warmer! \u2665 My favourite chapter began on our anniversary, and my favourite person was born on your birthday \u2014 write both dates side-by-side in d-m-m-d order.",
	"Think of two days I'll never forget: the day you became mine, and the day heaven sent you here \u2665 Join them into one 6-digit secret (d-m-m-d, no dashes or extra zeroes).",
	"Little clue from Abhay \u2665 If you took our anniversary date (day then month) and kissed it right next to your birthday (month then day), you'd unlock this whole page!",
	"You know these dates by heart, baby \u2665 Start with the two digits of our anniversary day + its month, then your birth month + the two digits of your birthday!",
	"Almost my heart's key! \u2665 First half = the day & month we started writing 'us'. Second half = the month & day my favourite smile was born. Together: d-m-m-d.",
	"Last tease before I give in, Jannu! \u2665 Put our anniversary (day, month) right beside your birthday (month, day) as 6 straight digits \u2014 one more wrong guess and I'll just tell you \u2665"
];

function buildCreativeFailureMessage(attempts) {
	if (attempts > 10) {
		return "Okay baby, I can't watch you keep guessing anymore \u2665 Here is the password: 279225 (our anniversary 27/9 + your birthday 2/25)!";
	}
	var hint = CREATIVE_HINTS[(attempts - 1) % CREATIVE_HINTS.length];
	return hint + " (Attempt " + attempts + " of 10)";
}

function initLockGate(onUnlock) {
	var gate = document.getElementById("lockGate");
	var card = gate ? gate.querySelector(".lock-card") : null;
	var form = document.getElementById("lockForm");
	var passInput = document.getElementById("authPassword");
	var toggleBtn = document.getElementById("togglePassword");
	var errorBox = document.getElementById("authError");
	var failedAttempts = 0;

	if (!gate || !form || !passInput) {
		if (typeof onUnlock === "function") {
			onUnlock();
		}
		return;
	}

	if (toggleBtn) {
		toggleBtn.addEventListener("click", function () {
			var isHidden = passInput.type === "password";
			passInput.type = isHidden ? "text" : "password";
			toggleBtn.textContent = isHidden ? "Hide" : "Show";
			toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
		});
	}

	form.addEventListener("submit", function (e) {
		e.preventDefault();

		if (validatePassword(passInput.value)) {
			if (errorBox) {
				errorBox.classList.remove("is-visible");
				errorBox.textContent = "";
			}
			gate.classList.add("is-unlocking");
			setTimeout(function () {
				gate.style.display = "none";
				if (typeof onUnlock === "function") {
					onUnlock();
				}
			}, 450);
			return;
		}

		failedAttempts++;
		if (errorBox) {
			errorBox.textContent = buildCreativeFailureMessage(failedAttempts);
			errorBox.classList.add("is-visible");
		}
		if (card) {
			card.classList.remove("is-shaking");
			void card.offsetWidth;
			card.classList.add("is-shaking");
		}
		passInput.focus();
	});
}
