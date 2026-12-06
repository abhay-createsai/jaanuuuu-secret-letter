(function () {
	var BASE = "babyyy/";

	// All 48 photos and 7 videos from babyyy/, interleaved across two flowing glass memory rivers
	var trackOneItems = [
		{ src: BASE + "IMG-20261024-WA0041.jpg", type: "image" },
		{ src: BASE + "IMG-20261025-WA0013.jpg", type: "image" },
		{ src: BASE + "IMG-20261026-WA0003.jpg", type: "image" },
		{ src: BASE + "VID-20261026-WA0037.mp4", type: "video" },
		{ src: BASE + "IMG-20261026-WA0004.jpg", type: "image" },
		{ src: BASE + "IMG-20261027-WA0031.jpg", type: "image" },
		{ src: BASE + "IMG-20261027-WA0032.jpg", type: "image" },
		{ src: BASE + "IMG-20261027-WA0033.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-05-23-22-39-58_a63b0f8076346d26cbdc1b971a1da2a7.jpg", type: "image" },
		{ src: BASE + "IMG-20261028-WA0001.jpg", type: "image" },
		{ src: BASE + "VID-20261108-WA0041.mp4", type: "video" },
		{ src: BASE + "IMG-20261028-WA0002.jpg", type: "image" },
		{ src: BASE + "IMG-20261028-WA0003.jpg", type: "image" },
		{ src: BASE + "IMG-20261028-WA0034.jpg", type: "image" },
		{ src: BASE + "IMG-20261029-WA0000.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-05-23-23-47-32_a63b0f8076346d26cbdc1b971a1da2a7.jpg", type: "image" },
		{ src: BASE + "IMG-20261103-WA0096.jpg", type: "image" },
		{ src: BASE + "VID-20261110-WA0006.mp4", type: "video" },
		{ src: BASE + "IMG-20261103-WA0097.jpg", type: "image" },
		{ src: BASE + "IMG-20261108-WA0040.jpg", type: "image" },
		{ src: BASE + "IMG-20261108-WA0055.jpg", type: "image" },
		{ src: BASE + "IMG-20261108-WA0061.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-06-00-40-15-69_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "IMG-20261108-WA0068.jpg", type: "image" },
		{ src: BASE + "VID-20261123-WA0012.mp4", type: "video" },
		{ src: BASE + "IMG-20261108-WA0069.jpg", type: "image" },
		{ src: BASE + "IMG-20261110-WA0001.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-12-22-22-59-36_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" }
	];

	var trackTwoItems = [
		{ src: BASE + "IMG-20261110-WA0002.jpg", type: "image" },
		{ src: BASE + "IMG-20261110-WA0003.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-14-22-10-52-46_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "VID-20261125-WA0015.mp4", type: "video" },
		{ src: BASE + "IMG-20261110-WA0004.jpg", type: "image" },
		{ src: BASE + "IMG-20261110-WA0005.jpg", type: "image" },
		{ src: BASE + "IMG_20261117_084922.jpg", type: "image" },
		{ src: BASE + "IMG_20261117_084937.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-16-11-32-35-73_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "IMG-20261123-WA0010.jpg", type: "image" },
		{ src: BASE + "IMG-20261123-WA0011.jpg", type: "image" },
		{ src: BASE + "VID-20261127-WA0309.mp4", type: "video" },
		{ src: BASE + "IMG-20261123-WA0013.jpg", type: "image" },
		{ src: BASE + "IMG-20261124-WA0001.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-25-01-49-35-87_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "IMG-20261124-WA0002.jpg", type: "image" },
		{ src: BASE + "IMG-20261124-WA0003.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-25-01-53-48-95_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "IMG-20261127-WA0310.jpg", type: "image" },
		{ src: BASE + "VID-20261202-WA0004.mp4", type: "video" },
		{ src: BASE + "IMG-20261201-WA0009.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-11-25-01-53-52-19_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "IMG-20261202-WA0010.jpg", type: "image" },
		{ src: BASE + "IMG-20261202-WA0011.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-12-06-00-45-13-06_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "Screenshot_2026-12-06-00-45-15-81_6012fa4d4ddec268fc5c7112cbb265e7.jpg", type: "image" },
		{ src: BASE + "Snapchat-1945949182.jpg", type: "image" }
	];

	var allItems = trackOneItems.concat(trackTwoItems);
	var activeIndex = 0;

	var TILT_ANGLES = [-3.2, 2.4, -1.6, 3.4, -2.5, 1.8];
	var FLOAT_OFFSETS = [-14, 10, -6, 16, -12, 8];

	function padFrame(num) {
		return num < 10 ? "0" + num : String(num);
	}

	function getThumbPath(src) {
		return BASE + "thumbs/" + src.slice(BASE.length);
	}

	function createCardEl(item, globalIndex, isDuplicate) {
		var slot = document.createElement("div");
		slot.className = "memory-float-slot";
		slot.style.setProperty("--base-y", FLOAT_OFFSETS[globalIndex % FLOAT_OFFSETS.length] + "px");
		slot.style.setProperty("--float-delay", (-(globalIndex % 7) * 0.75).toFixed(2) + "s");
		slot.style.setProperty("--float-dur", (4.6 + (globalIndex % 4) * 0.6).toFixed(2) + "s");

		var btn = document.createElement("button");
		btn.type = "button";
		btn.className = "memory-card";
		btn.setAttribute("aria-label", "View memory " + (globalIndex + 1));
		if (isDuplicate) {
			btn.setAttribute("tabindex", "-1");
			btn.setAttribute("aria-hidden", "true");
		}
		btn.style.setProperty("--card-tilt", TILT_ANGLES[globalIndex % TILT_ANGLES.length] + "deg");

		var glass = document.createElement("div");
		glass.className = "memory-glass";

		var mediaWrap = document.createElement("div");
		mediaWrap.className = "memory-media-wrap";

		if (item.type === "video") {
			var vid = document.createElement("video");
			vid.src = item.src;
			vid.muted = true;
			vid.loop = true;
			vid.playsInline = true;
			vid.setAttribute("muted", "");
			vid.setAttribute("loop", "");
			vid.setAttribute("playsinline", "");
			vid.preload = isDuplicate ? "none" : "metadata";
			vid.className = "memory-media memory-clip-video";
			mediaWrap.appendChild(vid);

			var badge = document.createElement("span");
			badge.className = "memory-video-badge";
			badge.textContent = "\u25B6 CLIP";
			mediaWrap.appendChild(badge);
		} else {
			var img = document.createElement("img");
			img.src = getThumbPath(item.src);
			img.alt = "Janvi memory " + (globalIndex + 1);
			img.decoding = "async";
			img.loading = "lazy";
			img.className = "memory-media";
			mediaWrap.appendChild(img);
		}

		var sheen = document.createElement("div");
		sheen.className = "memory-sheen";
		mediaWrap.appendChild(sheen);

		var caption = document.createElement("div");
		caption.className = "memory-caption";
		caption.innerHTML =
			'<span class="memory-num">#' + padFrame(globalIndex + 1) + '</span>' +
			'<span class="memory-heart">\u2665</span>';

		glass.appendChild(mediaWrap);
		glass.appendChild(caption);
		btn.appendChild(glass);
		slot.appendChild(btn);

		btn.addEventListener("click", function () {
			openLightbox(globalIndex);
		});

		return slot;
	}

	function populateTrack(trackId, items, offsetIndex) {
		var track = document.getElementById(trackId);
		if (!track) {
			return;
		}
		var frag = document.createDocumentFragment();
		var i;
		for (i = 0; i < items.length; i++) {
			frag.appendChild(createCardEl(items[i], offsetIndex + i, false));
		}
		for (i = 0; i < items.length; i++) {
			frag.appendChild(createCardEl(items[i], offsetIndex + i, true));
		}
		track.appendChild(frag);
	}

	function renderLightboxMedia() {
		var stage = document.getElementById("lightboxStage");
		var counter = document.getElementById("lightboxCounter");
		if (!stage) {
			return;
		}
		stage.innerHTML = "";
		var item = allItems[activeIndex];
		if (!item) {
			return;
		}

		if (item.type === "video") {
			var vid = document.createElement("video");
			vid.src = item.src;
			vid.controls = true;
			vid.autoplay = true;
			vid.playsInline = true;
			vid.className = "lightbox-media";
			stage.appendChild(vid);
		} else {
			var img = document.createElement("img");
			img.src = item.src;
			img.alt = "Janvi memory " + (activeIndex + 1);
			img.className = "lightbox-media";
			stage.appendChild(img);
		}

		if (counter) {
			counter.textContent = "Memory " + padFrame(activeIndex + 1) + " of " + padFrame(allItems.length) + " \u2665";
		}
	}

	function openLightbox(idx) {
		var modal = document.getElementById("reelLightbox");
		if (!modal) {
			return;
		}
		activeIndex = (idx + allItems.length) % allItems.length;
		renderLightboxMedia();
		modal.classList.add("is-open");
		modal.setAttribute("aria-hidden", "false");
	}

	function closeLightbox() {
		var modal = document.getElementById("reelLightbox");
		var stage = document.getElementById("lightboxStage");
		if (!modal) {
			return;
		}
		modal.classList.remove("is-open");
		modal.setAttribute("aria-hidden", "true");
		if (stage) {
			stage.innerHTML = "";
		}
	}

	function stepLightbox(delta) {
		activeIndex = (activeIndex + delta + allItems.length) % allItems.length;
		renderLightboxMedia();
	}

	function initAmbientFloatingMemories() {
		var container = document.getElementById("ambientMemoryBg");
		if (!container) {
			return;
		}
		var imageOnly = allItems.filter(function (it) { return it.type === "image"; });
		var slots = [
			{ left: "3%", dur: 42, delay: -6, tilt: -5, drift: "16px" },
			{ left: "22%", dur: 48, delay: -24, tilt: 4, drift: "-14px" },
			{ left: "72%", dur: 45, delay: -15, tilt: -4, drift: "14px" },
			{ left: "89%", dur: 44, delay: -32, tilt: 5, drift: "-16px" }
		];

		var frag = document.createDocumentFragment();
		var step = Math.max(1, Math.floor(imageOnly.length / slots.length));

		for (var i = 0; i < slots.length; i++) {
			var item = imageOnly[(i * step) % imageOnly.length];
			var s = slots[i];

			var floater = document.createElement("div");
			floater.className = "ambient-memory-card";
			floater.style.left = s.left;
			floater.style.setProperty("--amb-dur", s.dur + "s");
			floater.style.setProperty("--amb-delay", s.delay + "s");
			floater.style.setProperty("--amb-tilt", s.tilt + "deg");
			floater.style.setProperty("--amb-drift", s.drift);

			var img = document.createElement("img");
			img.src = getThumbPath(item.src);
			img.alt = "";
			img.decoding = "async";
			img.loading = "lazy";
			floater.appendChild(img);
			frag.appendChild(floater);
		}
		container.appendChild(frag);
	}

	function setupLazyVideoPlayback() {
		if (typeof IntersectionObserver !== "function") {
			return;
		}
		var videos = document.querySelectorAll(".memory-clip-video");
		var activeCount = 0;
		var MAX_ACTIVE_VIDEOS = 2;

		var observer = new IntersectionObserver(function (entries) {
			for (var i = 0; i < entries.length; i++) {
				var entry = entries[i];
				var vid = entry.target;
				if (entry.isIntersecting) {
					if (vid.paused && activeCount < MAX_ACTIVE_VIDEOS) {
						activeCount++;
						var p = vid.play();
						if (p && typeof p.catch === "function") {
							p.catch(function () {});
						}
					}
				} else if (!vid.paused) {
					vid.pause();
					activeCount = Math.max(0, activeCount - 1);
				}
			}
		}, { threshold: 0.25 });

		for (var i = 0; i < videos.length; i++) {
			observer.observe(videos[i]);
		}
	}

	function initMovieReel() {
		initAmbientFloatingMemories();
		populateTrack("reelTrackOne", trackOneItems, 0);
		populateTrack("reelTrackTwo", trackTwoItems, trackOneItems.length);
		setupLazyVideoPlayback();

		var modal = document.getElementById("reelLightbox");
		var closeBtn = document.getElementById("lightboxClose");
		var prevBtn = document.getElementById("lightboxPrev");
		var nextBtn = document.getElementById("lightboxNext");
		var backdrop = modal ? modal.querySelector(".lightbox-backdrop") : null;

		if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
		if (backdrop) backdrop.addEventListener("click", closeLightbox);
		if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
		if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });

		document.addEventListener("keydown", function (e) {
			if (!modal || !modal.classList.contains("is-open")) {
				return;
			}
			if (e.key === "Escape") {
				closeLightbox();
			} else if (e.key === "ArrowLeft") {
				stepLightbox(-1);
			} else if (e.key === "ArrowRight") {
				stepLightbox(1);
			}
		});
	}

	window.babyyyReelItems = allItems;
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initMovieReel);
	} else {
		initMovieReel();
	}
})();
