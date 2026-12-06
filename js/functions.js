var $window = $(window), gardenCtx, gardenCanvas, $garden, garden;
var messagesShown = false;
var lastViewportWidth = $window.width();

$(function () {
	var $loveHeart = $("#loveHeart");
	offsetX = $loveHeart.width() / 2;
	offsetY = $loveHeart.height() / 2 - 55;
	$garden = $("#garden");
	gardenCanvas = $garden[0];
	gardenCanvas.width = $loveHeart.width();
	gardenCanvas.height = $loveHeart.height();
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

function validateCredentials(nameInput, passInput) {
	var cleanName = $.trim(nameInput || "").toLowerCase();
	var cleanPass = $.trim(passInput || "");
	return {
		nameOk: cleanName === "jaanuuuu",
		passOk: cleanPass === "279225"
	};
}

function buildCreativeFailureMessage(result, attempts) {
	if (attempts > 10) {
		return "Okay baby, I can't watch you keep guessing anymore \u2665 Here is your secret key \u2014 Name: jaanuuuu | Password: 279225 (our anniversary 27/9 + your birthday 2/25)!";
	}
	var suffix = " (Attempt " + attempts + " of 10)";
	if (result.nameOk && !result.passOk) {
		return "Almost there, jaanuuuu \u2665 Think of two moments etched in my heart: start with our anniversary date, then follow it right up with your birthday \u2014 the day the world got its prettiest gift. Put them together as d-m-m-d (no dashes)." + suffix;
	}
	if (!result.nameOk && result.passOk) {
		return "Ooh, you nailed the secret code! \u2665 For Name, type the playful, stretched-out way I call you: jaanuuuu" + suffix;
	}
	return "Not quite, my love \u2665 Think of two moments etched in my heart: start with our anniversary date, then follow it right up with your birthday \u2014 the day the world got a little brighter. Put them together as d-m-m-d (no dashes), and type your special nickname (jaanuuuu) in Name!" + suffix;
}

function initLockGate(onUnlock) {
	var $gate = $("#lockGate");
	var $card = $gate.find(".lock-card");
	var $form = $("#lockForm");
	var $name = $("#authName");
	var $pass = $("#authPassword");
	var $toggle = $("#togglePassword");
	var $error = $("#authError");
	var failedAttempts = 0;

	if (!$gate.length) {
		if (typeof onUnlock === "function") {
			onUnlock();
		}
		return;
	}

	$toggle.on("click", function () {
		var isHidden = $pass.attr("type") === "password";
		$pass.attr("type", isHidden ? "text" : "password");
		$toggle.text(isHidden ? "Hide" : "Show");
		$toggle.attr("aria-label", isHidden ? "Hide password" : "Show password");
	});

	$form.on("submit", function (e) {
		e.preventDefault();
		var result = validateCredentials($name.val(), $pass.val());

		if (result.nameOk && result.passOk) {
			$error.removeClass("is-visible").text("");
			$gate.addClass("is-unlocking");
			setTimeout(function () {
				$gate.hide();
				if (typeof onUnlock === "function") {
					onUnlock();
				}
			}, 450);
			return;
		}

		failedAttempts++;
		$error.text(buildCreativeFailureMessage(result, failedAttempts)).addClass("is-visible");
		$card.removeClass("is-shaking");
		if ($card[0]) {
			void $card[0].offsetWidth;
		}
		$card.addClass("is-shaking");

		if (!result.nameOk) {
			$name.focus();
		} else {
			$pass.focus();
		}
	});
}
