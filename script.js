
    const playBtn = document.getElementById('play');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const progressContainer = document.getElementById('progress-container');
    const progress = document.getElementById('progress');
    const progressThumb = document.getElementById('progress-thumb'); 
    const title = document.getElementById('title');
    const albumArt = document.getElementById('album-art');
    const playlistContainer = document.getElementById('playlist');

    const volumeSlider = document.getElementById('volume-slider');
    let currentVolume = 100;

    const tracks = [
      {
        title: "Overworld Bgm - Super Mario World(1990)",
        url: "https://api.soundcloud.com/tracks/855971419",
        cover: "https://i1.sndcdn.com/artworks-ti7K9K7MyP663REg-5frQbA-t500x500.jpg"
      },
      {
        title: "YaSuKe 弥助 !!! (Prod. Sim)",
        url: "https://api.soundcloud.com/tracks/1123049251",
        cover: "https://i1.sndcdn.com/artworks-WQGncTCPSeYOVdtC-Ucf2zg-t500x500.jpg"
      },
      {
        title: "DJ GATOR AIDS @ SWAMP FEST 23",
        url: "https://api.soundcloud.com/tracks/1967183415",
        cover: "https://i1.sndcdn.com/artworks-WcVRnt3QHm0mzgp3-8O03yw-t500x500.jpg"
      },
      {
        title: "Metallica No Fone!! *.°+^^ (p. frozy x warheart)",
        url: "https://api.soundcloud.com/tracks/1215090046",
        cover: "https://i1.sndcdn.com/artworks-UrzdJFhLRadm4d1s-62Lm2g-t500x500.jpg"
      },
      {
        title: "Vai na Piroca Amor – MUST MIV",
        url: "https://api.soundcloud.com/tracks/679115748",
        cover: "https://i1.sndcdn.com/artworks-000595775634-ggf7kl-t500x500.jpg"
      },
      {
        title: "Cogumelo - tocanna",
        url: "https://api.soundcloud.com/tracks/2091422595",
        cover: "https://i1.sndcdn.com/artworks-OFnLqaC71Q2k-0-t500x500.png"
      },
      {
        title: "VAI SENTAR NA GLOCK COM PENTÃO ADAPTADO !!FAIXA 10 DO SET : Koala6xis – Setparte3",
        url: "https://api.soundcloud.com/tracks/1911632888",
        cover: "https://i1.sndcdn.com/artworks-VdzA62hnYCNxKNaG-chZCBw-t500x500.jpg"
      },
      {
        title: "eu ainda amo a pinkpantheress [[catzin]]",
        url: "https://api.soundcloud.com/tracks/196703755",
        cover: "https://i1.sndcdn.com/artworks-BPEZreHke3SWv7NG-z3nMkA-t500x500.png"
      },
      {
        title: "A. So, Tell Me, Tell Me - Shavonne",
        url: "https://api.soundcloud.com/tracks/335504833",
        cover: "https://i1.sndcdn.com/artworks-000235887840-e9fabx-t500x500.jpg"
      },
      {
        title: "Lil Suzy - Take Me In Your Arms",
        url: "https://api.soundcloud.com/tracks/165411256",
        cover: "https://i1.sndcdn.com/artworks-000089542969-fl49p8-t500x500.jpg"
      },
      {
        title: "Freestyle - Don't Stop the Rock",
        url: "https://api.soundcloud.com/tracks/73115579",
        cover: "https://i1.sndcdn.com/artworks-baeRippUgVXMA29p-3XUI5g-t500x500.jpg"
      },
      {
        title: "Fall Slowly (Falling Mix)",
        url: "https://api.soundcloud.com/tracks/1938804185",
        cover: "https://i1.sndcdn.com/artworks-XiJBjMfX0BBk-0-t500x500.jpg"
      },
      {
        title: "DUELO DE GIGANTES PIPOS X PIT BULL CRUEL - Minhoca 2019",
        url: "https://api.soundcloud.com/tracks/610376136",
        cover: "https://i1.sndcdn.com/artworks-000524952846-909eeu-t500x500.jpg"
      }
    ];


    let trackIndex = 0;
    let isPlaying = false;
    const widget = SC.Widget(document.getElementById('sc-player'));

    // Variáveis para arrastar o thumb
    let isDraggingThumb = false;

    function loadTrack(index, autoplay = false) {
      widget.load(tracks[index].url, {
        auto_play: autoplay,
        show_artwork: false
      });
      title.textContent = tracks[index].title;
      albumArt.src = "https://c.tenor.com/ihCgYANplFYAAAAd/tenor.gif"; // GATO FIXO
      albumArt.classList.remove("playing");
      progress.style.width = "0%";
      progressThumb.style.left = "0%"; // Reseta a posição do thumb
      playBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
      volumeSlider.value = currentVolume;
      widget.setVolume(currentVolume);
    }

    playBtn.addEventListener('click', () => {
      if (isPlaying) widget.pause(); else widget.play();
    });

    prevBtn.addEventListener('click', () => {
      trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
      loadTrack(trackIndex, true);
    });

    nextBtn.addEventListener('click', () => {
      trackIndex = (trackIndex + 1) % tracks.length;
      loadTrack(trackIndex, true);
    });

    widget.bind(SC.Widget.Events.PLAY, () => {
      isPlaying = true;
      playBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
      albumArt.classList.add("playing");
    });

    widget.bind(SC.Widget.Events.PAUSE, () => {
      isPlaying = false;
      playBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
      albumArt.classList.remove("playing");
    });

    widget.bind(SC.Widget.Events.PLAY_PROGRESS, (e) => {
      // Só atualiza se o thumb não estiver sendo arrastado
      if (!isDraggingThumb) {
        const percent = (e.currentPosition / e.duration) * 100;
        progress.style.width = `${percent}%`;
        progressThumb.style.left = `${percent}%`; // Atualiza a posição do thumb
      }
    });
widget.bind(SC.Widget.Events.FINISH, () => {
  trackIndex = (trackIndex + 1) % tracks.length;
  loadTrack(trackIndex, true);
});


    // Função para calcular e buscar a posição na música
    function seekToPosition(e) {
      const width = progressContainer.clientWidth;
      // Calcula a posição do clique/arrasto em relação ao contêiner
      let clickX = e.offsetX;
      if (e.type === 'mousemove' || e.type === 'touchmove') {
          // Para eventos de arrasto, use clientX e ajuste pelo offsetLeft do container
          clickX = e.clientX - progressContainer.getBoundingClientRect().left;
      }

      // Garante que o clickX esteja dentro dos limites (0 a width)
      clickX = Math.max(0, Math.min(clickX, width));

      const percent = (clickX / width) * 100;

      // Atualiza a barra de progresso e o thumb imediatamente para feedback visual
      progress.style.width = `${percent}%`;
      progressThumb.style.left = `${percent}%`;

      widget.getDuration((duration) => {
        widget.seekTo((clickX / width) * duration);
      });
    }

    // Evento de clique na barra de progresso (para pular)
    progressContainer.addEventListener('click', (e) => {
        // Se o clique foi no thumb, não faça nada (o arrasto vai lidar com isso)
        if (e.target === progressThumb) return;
        seekToPosition(e);
    });

    // Eventos para arrastar o thumb
    progressThumb.addEventListener('mousedown', (e) => {
        isDraggingThumb = true;
        // Previne que o navegador arraste a imagem do thumb
        e.preventDefault();
    });

    // Adiciona listeners ao document para que o arrasto funcione mesmo fora do thumb
    document.addEventListener('mousemove', (e) => {
        if (isDraggingThumb) {
            seekToPosition(e);
        }
    });

    document.addEventListener('mouseup', () => {
        if (isDraggingThumb) {
            isDraggingThumb = false;
            // Opcional: Força uma atualização final da posição da música
            // (seekToPosition já é chamado no mousemove, mas garante)
        }
    });

    // Eventos Touch para dispositivos móveis
    progressThumb.addEventListener('touchstart', (e) => {
        isDraggingThumb = true;
        e.preventDefault(); // Previne o scroll da página
    });

    document.addEventListener('touchmove', (e) => {
        if (isDraggingThumb && e.touches.length > 0) {
            // Use clientX do primeiro toque
            const touchX = e.touches[0].clientX;
            const width = progressContainer.clientWidth;
            const containerLeft = progressContainer.getBoundingClientRect().left;
            const clickX = touchX - containerLeft;

            const percent = (clickX / width) * 100;
            progress.style.width = `${percent}%`;
            progressThumb.style.left = `${percent}%`;

            widget.getDuration((duration) => {
                widget.seekTo((clickX / width) * duration);
            });
        }
    });

    document.addEventListener('touchend', () => {
        isDraggingThumb = false;
    });


    volumeSlider.addEventListener('input', (e) => {
      currentVolume = e.target.value;
      widget.setVolume(currentVolume);
    });

    function buildPlaylist() {
      tracks.forEach((track, i) => {
        const div = document.createElement('div');
        div.classList.add('track-item');
        div.innerHTML = `
          <img class="track-thumb" src="${track.cover}" alt="${track.title}">
          <span class="track-title">${track.title}</span>
        `;
        div.addEventListener('click', () => {
          trackIndex = i;
          loadTrack(trackIndex, true);
        });
        playlistContainer.appendChild(div);
      });
    }

    loadTrack(trackIndex);
    buildPlaylist();
  

// ==== MENU LATERAL SCRIPT ==== //
const toggleBtn = document.getElementById("menu-toggle");
const menuBar = document.getElementById("menu-bar");
const menuBtns = menuBar.querySelectorAll(".menu-btn");

let isMenuOpen = false;

toggleBtn.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  menuBar.style.display = isMenuOpen ? "flex" : "none";
});

menuBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    switch(index) {
      case 0: alert("Abrindo playlist"); break;
      case 1: alert("Modo fone ativado"); break;
      case 2: alert("Abrindo configurações"); break;
      case 3: isMenuOpen = false; menuBar.style.display = "none"; break;
    }
  });
});
