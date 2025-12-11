// ==================== BOTTOM PLAYER BAR ====================
document.addEventListener('DOMContentLoaded', function() {
    const audioPlayer = document.getElementById('audioPlayer');
    const playerBar = document.getElementById('playerBar');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const muteBtn = document.getElementById('muteBtn');
    const volumeIcon = document.getElementById('volumeIcon');
    const muteIcon = document.getElementById('muteIcon');
    const volumeSlider = document.getElementById('volumeSlider');
    const progressBar = document.getElementById('progressBar');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const playerArtwork = document.getElementById('playerArtwork');
    const playerTitle = document.getElementById('playerTitle');
    const playerArtist = document.getElementById('playerArtist');

    // Track metadata database with release years
    const trackDatabase = {
        'LEVEL UP!': {
            title: 'LEVEL UP!',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2025',
            releaseYear: 2025,
            duration: '5:05',
            plays: '1,591',
            artwork: 'tracks artwork/LEVEL UP!.jpg',
            src: 'audio/LEVEL UP!.wav'
        },
        'Sparkly Kitten': {
            title: 'Sparkly Kitten',
            artist: 'Kimchisushi & Nya',
            album: 'Single',
            releaseDate: '2025',
            releaseYear: 2025,
            duration: '3:45',
            plays: '850',
            artwork: 'tracks artwork/Sparkly Kitten.jpg',
            src: 'audio/Sparkly Kitten.wav'
        },
        'Our Secret': {
            title: 'Our Secret',
            artist: 'Kimchisushi ft. Harose, Anais',
            album: 'Single',
            releaseDate: '2024',
            releaseYear: 2024,
            duration: '4:12',
            plays: '3,421',
            artwork: 'tracks artwork/Our Secret.png',
            src: 'audio/Our Secret.wav'
        },
        'Arcane Vermillion Daybreak': {
            title: 'Arcane Vermillion Daybreak',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2023',
            releaseYear: 2023,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/Arcane Vermillion Daybreak.png',
            src: 'audio/Arcane Vermillion Daybreak.wav'
        },
        'AZIDE': {
            title: 'AZIDE',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'https://i.scdn.co/image/ab67616d00001e02f044bd4b9b9511245a0677b6',
            src: 'audio/AZIDE.wav'
        },
        'Cosmic Entity': {
            title: 'Cosmic Entity',
            artist: 'Kimchisushi ft. Sanae, XmaXa, StarlingEDM',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/Cosmic Entity.jpg',
            src: 'audio/Cosmic Entity.mp3'
        },
        'Dawn Silhouette': {
            title: 'Dawn Silhouette',
            artist: 'Kimchisushi ft. Anais',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/dawn silhoutte.jpg',
            src: 'audio/Dawn Silhouette.mp3'
        },
        'Ponkponk': {
            title: 'Ponkponk',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/ponkponk.jpg',
            src: 'audio/Ponkponk.wav'
        },
        'Santa hien len va noi': {
            title: 'Santa hien len va noi',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/Santa hien len va noi.jpg',
            src: 'audio/Santa hien len va noi.wav'
        },
        'Summer': {
            title: 'Summer',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2019',
            releaseYear: 2019,
            duration: '—',
            plays: '',
            artwork: 'https://f4.bcbits.com/img/a4015716531_10.jpg',
            src: 'audio/Summer.wav'
        },
        'Muỗng kem Mascapone': {
            title: 'Muỗng kem Mascapone',
            artist: 'Kimchisushi ft. Bloom Project',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'https://static.wikia.nocookie.net/virtualyoutuber/images/e/ec/Nika_Linh_Lan_icon.jpg',
            src: 'audio/Muỗng kem Mascapone.wav'
        },
        'Thìa cà phê Au Lait': {
            title: 'Thìa cà phê Au Lait',
            artist: 'Kimchisushi ft. Bloom Project',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'https://static.wikia.nocookie.net/virtualyoutuber/images/e/ec/Nika_Lan_Linh_icon.jpg',
            src: 'audio/Thìa cà phê Au Lait.wav'
        },
        'Thiên Trà': {
            title: 'Thiên Trà',
            artist: 'Kimchisushi ft. Bloom Project',
            album: 'Single',
            releaseDate: '2022',
            releaseYear: 2022,
            duration: '—',
            plays: '',
            artwork: 'tracks artwork/Thiên Trà.png',
            src: 'audio/Thiên Trà.wav'
        },
        'Yumeii': {
            title: 'Yumeii (Album)',
            artist: 'Kimchisushi',
            album: 'Album',
            releaseDate: '2021',
            releaseYear: 2021,
            duration: '—',
            plays: '45,687',
            artwork: 'https://f4.bcbits.com/img/a3568939108_10.jpg',
            isAlbum: true,
            tracks: [
                { title: 'Hi [intro]', src: 'audio/1. Hi [intro].mp3' },
                { title: 'Chiec hac giay', src: 'audio/2. Chiec hac giay.mp3' },
                { title: 'Tieu ngu', src: 'audio/3. Tieu ngu.mp3' },
                { title: '[interlude]', src: 'audio/4. [interlude].mp3' },
                { title: 'Hoa huong duong', src: 'audio/5. Hoa huong duong.mp3' },
                { title: 'Nghe noi em thich mua thu, anh cung vay', src: 'audio/6.Nghe noi em thich mua thu, anh cung vay.mp3' },
                { title: 'Em di hoc dayyy~', src: 'audio/7. Em di hoc dayyy~.mp3' },
                { title: 'Yeu chet di duoc', src: 'audio/8. Yeu chet di duoc.mp3' },
                { title: 'Dreamy', src: 'audio/9. Dreamy.mp3' },
                { title: 'Reality', src: 'audio/10. Reality.mp3' },
                { title: 'Wo hao xiang ni', src: 'audio/11. Wo hao xiang ni.mp3' },
                { title: 'a cute thing is sleeping [outro]', src: 'audio/12. a cute thing is sleeping [outro].mp3' }
            ]
        },
        'Doki Doki': {
            title: 'Doki Doki',
            artist: 'Kimchisushi & TeaA',
            album: 'Single',
            releaseDate: '2021',
            releaseYear: 2021,
            duration: '3:37',
            plays: '5,240',
            artwork: 'tracks artwork/Doki doki.jfif',
            src: 'audio/Doki Doki.mp3'
        },
        'Farewell': {
            title: 'Farewell (feat. yuca)',
            artist: 'Kimchisushi & nya & yuca',
            album: 'Single',
            releaseDate: '2021',
            releaseYear: 2021,
            duration: '—',
            plays: '',
            artwork: 'https://f4.bcbits.com/img/a2928012073_10.jpg',
            src: 'audio/Farewell (feat. Yuca).wav'
        },
        'Sugar': {
            title: 'Sugar',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2020',
            releaseYear: 2020,
            duration: '4:05',
            plays: '93,702',
            artwork: 'tracks artwork/Sugar.jpg',
            src: 'audio/Sugar.wav'
        },
        'Aurora': {
            title: 'Aurora',
            artist: 'Kimchisushi',
            album: 'Single',
            releaseDate: '2019',
            releaseYear: 2019,
            duration: '3:25',
            plays: '168,638',
            artwork: 'tracks artwork/Aurora.png',
            src: 'audio/Aurora.wav'
        }
    };

    let currentTrack = null;
    let currentTrackIndex = -1;
    let currentAlbumTrackIndex = null;
    let isShuffled = false;
    let repeatMode = 'off'; // 'off', 'all', 'one'
    let shuffledTracks = [];

    // Sort tracks by release year (newest to oldest)
    const allTracks = Object.keys(trackDatabase).sort((a, b) => {
        return trackDatabase[b].releaseYear - trackDatabase[a].releaseYear;
    });

    // ==================== HEART/LIKE SYSTEM ====================
    const heartBtn = document.getElementById('heartBtn');
    const heartCount = document.getElementById('heartCount');
    let trackLikes = {};

    // Load likes from localStorage
    const savedLikes = localStorage.getItem('trackLikes');
    if (savedLikes) {
        trackLikes = JSON.parse(savedLikes);
    }

    // ==================== VOLUME PERSISTENCE ====================
    // Load saved volume from localStorage (default: 80%)
    const savedVolume = localStorage.getItem('playerVolume');
    if (savedVolume !== null) {
        audioPlayer.volume = parseFloat(savedVolume);
        if (volumeSlider) volumeSlider.value = parseFloat(savedVolume) * 100;
    } else {
        // Set default volume to 70%
        audioPlayer.volume = 0.7;
        if (volumeSlider) volumeSlider.value = 70;
    }

    function updateHeartDisplay() {
        if (!currentTrack || !heartBtn || !heartCount) return;

        const likes = trackLikes[currentTrack] || 0;
        heartCount.textContent = likes;

        if (likes > 0) {
            heartBtn.classList.add('liked');
        } else {
            heartBtn.classList.remove('liked');
        }
    }

    // ==================== SHOW PLAYER BAR ====================
    function showPlayerBar() {
        playerBar.classList.add('active');
    }

    // ==================== UPDATE PLAYER INFO ====================
    function updatePlayerInfo(trackName, albumTrackIndex = null, customArtwork = null) {
        const track = trackDatabase[trackName];
        if (!track) return;

        playerArtist.textContent = track.artist;

        let artworkUrl;

        // Handle album/EP tracks
        if ((track.isAlbum || track.isEP) && albumTrackIndex !== null && track.tracks) {
            const albumTrack = track.tracks[albumTrackIndex];
            playerTitle.textContent = albumTrack.title;
            audioPlayer.src = albumTrack.src;
            artworkUrl = customArtwork || albumTrack.artwork || track.artwork;
            playerArtwork.src = artworkUrl;
        } else {
            playerTitle.textContent = track.title;
            artworkUrl = track.artwork;
            playerArtwork.src = artworkUrl;
            if (track.src) {
                audioPlayer.src = track.src;
            }
        }

        // Update player bar background with artwork
        if (artworkUrl && playerBar) {
            playerBar.style.setProperty('--artwork-url', `url('${artworkUrl}')`);
            playerBar.classList.add('has-artwork');

            // Update the ::before pseudo-element background
            const style = document.createElement('style');
            style.textContent = `.player-bar.has-artwork::before { background-image: url('${artworkUrl}'); }`;

            // Remove previous dynamic style if exists
            const oldStyle = document.getElementById('dynamic-player-bg');
            if (oldStyle) {
                oldStyle.remove();
            }

            style.id = 'dynamic-player-bg';
            document.head.appendChild(style);
        }

        // Update heart display for new track
        updateHeartDisplay();
    }

    // ==================== VOLUME CONTROL ====================
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            const volume = volumeSlider.value / 100;
            audioPlayer.volume = volume;

            // Save volume to localStorage
            localStorage.setItem('playerVolume', volume);

            // Update mute icon based on volume
            if (volumeSlider.value == 0) {
                if (volumeIcon) volumeIcon.style.display = 'none';
                if (muteIcon) muteIcon.style.display = 'block';
            } else {
                if (volumeIcon) volumeIcon.style.display = 'block';
                if (muteIcon) muteIcon.style.display = 'none';
            }
        });
    }

    // ==================== TRACK LINK CLICKS ====================
    const trackLinks = document.querySelectorAll('.track-link');
    trackLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default if it's a playlist toggle button
            if (this.classList.contains('playlist-toggle')) {
                return;
            }

            e.preventDefault();

            const trackName = this.getAttribute('data-track') || this.textContent.trim();
            const albumTrackIndex = this.getAttribute('data-album-track');
            const customArtwork = this.getAttribute('data-artwork');

            if (trackDatabase[trackName]) {
                currentTrack = trackName;
                currentTrackIndex = allTracks.indexOf(trackName);

                if (albumTrackIndex !== null) {
                    updatePlayerInfo(trackName, parseInt(albumTrackIndex), customArtwork);
                } else {
                    updatePlayerInfo(trackName);
                }

                showPlayerBar();

                // Auto-play
                if (audioPlayer.src) {
                    audioPlayer.play().catch(error => {
                        console.warn('Audio playback prevented:', error.message);
                    });
                }
            }
        });
    });

    // ==================== PLAYLIST TOGGLE ====================
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('playlist-toggle')) {
            e.preventDefault();
            const content = e.target.nextElementSibling;
            if (content && content.classList.contains('playlist-content')) {
                content.classList.toggle('active');
                e.target.textContent = content.classList.contains('active') ? 'Hide Tracks' : 'Show Tracks';
            }
        }
    });

    // ==================== PLAY/PAUSE ====================
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            if (audioPlayer.paused) {
                audioPlayer.play();
            } else {
                audioPlayer.pause();
            }
        });
    }

    audioPlayer.addEventListener('play', function() {
        if (playIcon) playIcon.style.display = 'none';
        if (pauseIcon) pauseIcon.style.display = 'block';
    });

    audioPlayer.addEventListener('pause', function() {
        if (playIcon) playIcon.style.display = 'block';
        if (pauseIcon) pauseIcon.style.display = 'none';
    });

    // ==================== NEXT/PREVIOUS TRACK ====================
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentTrack) {
                const playlist = isShuffled ? shuffledTracks : allTracks;
                currentTrackIndex = playlist.indexOf(currentTrack);
                const nextIndex = (currentTrackIndex + 1) % playlist.length;
                const nextTrack = playlist[nextIndex];
                currentTrack = nextTrack;
                currentTrackIndex = nextIndex;
                updatePlayerInfo(nextTrack);
                audioPlayer.play();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentTrack) {
                const playlist = isShuffled ? shuffledTracks : allTracks;
                currentTrackIndex = playlist.indexOf(currentTrack);
                const prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
                const prevTrack = playlist[prevIndex];
                currentTrack = prevTrack;
                currentTrackIndex = prevIndex;
                updatePlayerInfo(prevTrack);
                audioPlayer.play();
            }
        });
    }

    // ==================== MUTE ====================
    if (muteBtn) {
        muteBtn.addEventListener('click', function() {
            if (audioPlayer.muted) {
                audioPlayer.muted = false;
                if (volumeIcon) volumeIcon.style.display = 'block';
                if (muteIcon) muteIcon.style.display = 'none';
                if (volumeSlider) volumeSlider.value = audioPlayer.volume * 100;
            } else {
                audioPlayer.muted = true;
                if (volumeIcon) volumeIcon.style.display = 'none';
                if (muteIcon) muteIcon.style.display = 'block';
            }
        });
    }

    // ==================== SHUFFLE ====================
    const shuffleBtn = document.getElementById('shuffleBtn');
    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', function() {
            isShuffled = !isShuffled;
            if (isShuffled) {
                shuffleBtn.classList.add('active');
                shuffleBtn.setAttribute('aria-pressed', 'true');
                // Create shuffled array
                shuffledTracks = [...allTracks];
                for (let i = shuffledTracks.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffledTracks[i], shuffledTracks[j]] = [shuffledTracks[j], shuffledTracks[i]];
                }
            } else {
                shuffleBtn.classList.remove('active');
                shuffleBtn.setAttribute('aria-pressed', 'false');
                shuffledTracks = [];
            }
        });
    }

    // ==================== REPEAT ====================
    const repeatBtn = document.getElementById('repeatBtn');
    const repeatIcon = document.getElementById('repeatIcon');
    const repeatOneIcon = document.getElementById('repeatOneIcon');

    if (repeatBtn) {
        repeatBtn.addEventListener('click', function() {
            if (repeatMode === 'off') {
                repeatMode = 'all';
                repeatBtn.classList.add('active');
                repeatBtn.setAttribute('aria-pressed', 'true');
                repeatBtn.title = 'Repeat All';
                repeatBtn.setAttribute('aria-label', 'Repeat all tracks');
            } else if (repeatMode === 'all') {
                repeatMode = 'one';
                repeatBtn.title = 'Repeat One';
                repeatBtn.setAttribute('aria-label', 'Repeat current track');
                if (repeatIcon) repeatIcon.style.display = 'none';
                if (repeatOneIcon) repeatOneIcon.style.display = 'block';
            } else {
                repeatMode = 'off';
                repeatBtn.classList.remove('active');
                repeatBtn.setAttribute('aria-pressed', 'false');
                repeatBtn.title = 'Repeat Off';
                repeatBtn.setAttribute('aria-label', 'Toggle repeat');
                if (repeatIcon) repeatIcon.style.display = 'block';
                if (repeatOneIcon) repeatOneIcon.style.display = 'none';
            }
        });
    }

    // ==================== HEART CLICK HANDLER ====================
    if (heartBtn) {
        heartBtn.addEventListener('click', function() {
            if (!currentTrack) return;

            if (!trackLikes[currentTrack]) {
                trackLikes[currentTrack] = 0;
            }

            trackLikes[currentTrack]++;
            heartBtn.classList.add('liked');
            heartCount.textContent = trackLikes[currentTrack];

            // Save to localStorage
            localStorage.setItem('trackLikes', JSON.stringify(trackLikes));
        });
    }

    // ==================== PROGRESS BAR ====================
    audioPlayer.addEventListener('timeupdate', function() {
        if (progressBar && audioPlayer.duration) {
            const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressBar.value = progress;
            progressBar.style.setProperty('--progress', progress + '%');

            if (currentTimeEl) {
                currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
            }
        }
    });

    audioPlayer.addEventListener('loadedmetadata', function() {
        if (totalTimeEl && audioPlayer.duration) {
            totalTimeEl.textContent = formatTime(audioPlayer.duration);
        }
        if (progressBar) {
            progressBar.value = 0;
            progressBar.style.setProperty('--progress', '0%');
        }
    });

    if (progressBar) {
        progressBar.addEventListener('input', function() {
            if (audioPlayer.duration) {
                const time = (progressBar.value / 100) * audioPlayer.duration;
                audioPlayer.currentTime = time;
            }
        });
    }

    // ==================== FORMAT TIME ====================
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ':' + (secs < 10 ? '0' : '') + secs;
    }

    // ==================== AUTO-PLAY NEXT ====================
    audioPlayer.addEventListener('ended', function() {
        if (repeatMode === 'one') {
            // Repeat current track
            audioPlayer.currentTime = 0;
            audioPlayer.play();
        } else if (repeatMode === 'all' || isShuffled) {
            // Play next track
            if (nextBtn) {
                nextBtn.click();
            }
        } else if (repeatMode === 'off') {
            // Check if we're at the last track
            const playlist = isShuffled ? shuffledTracks : allTracks;
            currentTrackIndex = playlist.indexOf(currentTrack);
            if (currentTrackIndex < playlist.length - 1) {
                // Not at end, play next
                if (nextBtn) {
                    nextBtn.click();
                }
            }
            // Otherwise stop (don't loop back to first track)
        }
    });

    // ==================== SMOOTH SCROLL ====================
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== MODAL FOR ALBUM TRACKS ====================
    const albumModal = document.getElementById('albumModal');
    const modalPlaylist = document.getElementById('modalPlaylist');
    const modalAlbumTitle = document.getElementById('modalAlbumTitle');
    const closeModal = document.getElementById('closeModal');

    // Open modal when clicking "Show Tracks" button
    document.addEventListener('click', function(e) {
        const playlistToggle = e.target.closest('.playlist-toggle');
        if (playlistToggle) {
            e.preventDefault();
            const albumName = playlistToggle.getAttribute('data-album');
            const albumData = trackDatabase[albumName];

            if (albumData && (albumData.isAlbum || albumData.isEP)) {
                // Set modal title
                modalAlbumTitle.textContent = albumData.title;

                // Clear previous tracks
                modalPlaylist.innerHTML = '';

                // Populate tracks
                albumData.tracks.forEach((track, index) => {
                    const trackDiv = document.createElement('div');
                    trackDiv.className = 'playlist-track track-link';
                    trackDiv.setAttribute('data-track', albumName);
                    trackDiv.setAttribute('data-album-track', index);
                    trackDiv.innerHTML = `
                        <span class="playlist-track-number">${index + 1}</span>
                        <span class="playlist-track-name">${track.title}</span>
                    `;
                    modalPlaylist.appendChild(trackDiv);
                });

                // Show modal
                albumModal.classList.add('active');
            }
        }
    });

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            albumModal.classList.remove('active');
        });
    }

    // Close modal when clicking outside
    if (albumModal) {
        albumModal.addEventListener('click', function(e) {
            if (e.target === albumModal) {
                albumModal.classList.remove('active');
            }
        });
    }

    // Handle clicks on modal playlist tracks
    if (modalPlaylist) {
        modalPlaylist.addEventListener('click', function(e) {
            const trackDiv = e.target.closest('.playlist-track');
            if (trackDiv) {
                e.preventDefault();
                const trackName = trackDiv.getAttribute('data-track');
                const albumTrackIndex = trackDiv.getAttribute('data-album-track');

                if (trackDatabase[trackName]) {
                    currentTrack = trackName;
                    currentTrackIndex = allTracks.indexOf(trackName);
                    updatePlayerInfo(trackName, parseInt(albumTrackIndex));
                    showPlayerBar();

                    // Auto-play
                    if (audioPlayer.src) {
                        audioPlayer.play().catch(error => {
                            console.warn('Audio playback prevented:', error.message);
                        });
                    }

                    // Don't close modal - let user select multiple tracks or manually close
                    // albumModal.classList.remove('active');
                }
            }
        });
    }

    // ==================== RANDOM PLAY FOR ALBUM ARTWORK ====================
    document.addEventListener('click', function(e) {
        // Check if clicked element is an album artwork link
        if (e.target.closest('.album-artwork-link')) {
            e.preventDefault();
            const link = e.target.closest('.album-artwork-link');
            const albumName = link.getAttribute('data-track');
            const albumData = trackDatabase[albumName];

            if (albumData && (albumData.isAlbum || albumData.isEP) && albumData.tracks) {
                // Pick a random track from the album
                const randomIndex = Math.floor(Math.random() * albumData.tracks.length);

                // Update current track
                currentTrackIndex = allTracks.indexOf(albumName);
                currentAlbumTrackIndex = randomIndex;

                // Play the random track
                updatePlayerInfo(albumName, randomIndex);
                audioPlayer.play();
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
                playerBar.classList.add('active');
            }
        }
    });

    // ==================== AUDIO ERROR HANDLING ====================
    audioPlayer.addEventListener('error', function() {
        if (audioPlayer.error) {
            console.error('Audio playback error:', audioPlayer.error.message);
            // Reset player on error
            if (playIcon) playIcon.style.display = 'block';
            if (pauseIcon) pauseIcon.style.display = 'none';
        }
    });

    // ==================== BACK TO TOP BUTTON ====================
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        // Show/hide button based on scroll position
        let scrollTicking = false;
        window.addEventListener('scroll', function() {
            if (!scrollTicking) {
                requestAnimationFrame(() => {
                    if (window.scrollY > 300) {
                        backToTopBtn.classList.add('visible');
                    } else {
                        backToTopBtn.classList.remove('visible');
                    }
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        }, { passive: true });

        // Scroll to top when clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
