document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('enableNotifications');

  if (!button) return;

  button.addEventListener('click', async () => {
    if (!('Notification' in window)) {
      alert('Your browser does not support notifications.');
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      alert('Notifications enabled successfully!');
    } else {
      alert('Notification permission was not granted.');
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  //  ELEMENTS
  const soundPreference = document.getElementById('soundPreference');
  const toggleButton = document.getElementById('toggleSound');

  const dataElement = document.getElementById('expiryNotificationsData');
  const container = document.getElementById('expiryAlertContainer');

  // SOUND INITIALIZATION

  let soundEnabled = false;

  const expirySound = new Howl({
    src: ['/sounds/notification.mp3'],
    volume: 0.7,
    preload: true,

    onload: function () {
      console.log('Notification sound loaded successfully!');
    },

    onloaderror: function (id, error) {
      console.error('Sound loading error:', error);
    },

    onplayerror: function (id, error) {
      console.error('Sound playback error:', error);
    },
  });

  // LOAD SAVED SOUND PREFERENCE
  if (soundPreference) {
    soundEnabled = JSON.parse(soundPreference.textContent);
  }
  // UPDATE SOUND BUTTON

  function updateSoundButton() {
    if (!toggleButton) return;

    const buttonText = toggleButton.querySelector('span');
    const buttonIcon = toggleButton.querySelector('i');

    if (soundEnabled) {
      buttonText.textContent = 'Disable Sound';
      buttonIcon.className = 'fa-solid fa-volume-high';
    } else {
      buttonText.textContent = 'Enable Sound';
      buttonIcon.className = 'fa-solid fa-volume-xmark';
    }
  }

  // SAVE SOUND PREFERENCE IN DATABASE
  async function saveSoundPreference(enabled) {
    const response = await fetch('/sound-preference', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        enabled: enabled,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to save sound preference');
    }

    return data;
  }

  // ENABLE / DISABLE SOUND

  if (toggleButton) {
    toggleButton.addEventListener('click', async () => {
      const previousPreference = soundEnabled;
      const newPreference = !soundEnabled;

      toggleButton.disabled = true;

      try {
        if (newPreference) {
          // Resume audio context after user interaction
          if (Howler.ctx && Howler.ctx.state === 'suspended') {
            await Howler.ctx.resume();
          }

          // Play test sound
          expirySound.play();
        }

        // Save preference in database
        await saveSoundPreference(newPreference);

        soundEnabled = newPreference;

        updateSoundButton();

        console.log(
          soundEnabled ? 'Sound notifications enabled!' : 'Sound notifications disabled!',
        );
      } catch (error) {
        soundEnabled = previousPreference;

        console.error('Sound preference error:', error);
        console.log(error);

        alert('Unable to update sound preference.');
      } finally {
        toggleButton.disabled = false;
      }
    });
  }

  // Update button according to saved preference
  updateSoundButton();

  // PLAY EXPIRY NOTIFICATION SOUND

  function playSound() {
    if (soundEnabled) {
      expirySound.play();
    }
  }

  // BROWSER NOTIFICATION PERMISSION

  const notificationButton = document.getElementById('enableNotifications');

  if (notificationButton) {
    notificationButton.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        alert('Your browser does not support notifications.');
        return;
      }

      const permission = await Notification.requestPermission();

      if (permission === 'granted') {
        alert('Notifications enabled successfully!');
      } else {
        alert('Notification permission was not granted.');
      }
    });
  }

  // EXPIRY NOTIFICATION QUEUE

  if (!dataElement || !container) return;

  const notifications = JSON.parse(dataElement.textContent);

  let notificationQueue = [...notifications];

  // Display next notification
  function showNextNotification() {
    if (notificationQueue.length === 0) {
      container.innerHTML = '';
      return;
    }

    const notification = notificationQueue[0];

    if (!notification.message || notification.message.trim() === '') {
      notificationQueue.shift();

      showNextNotification();

      return;
    }

    container.innerHTML = `

      <div class="expiry-alert">

        <div class="d-flex justify-content-between align-items-center mb-2">

          <h6 class="mb-0">

            <i class="fa-solid fa-bell text-danger"></i>

            Expiry Alert

          </h6>
<button
  type="button"
  id="closeExpiryAlert"
  class="expiry-alert-close"
  aria-label="Dismiss notification">

  &times;

</button>

        </div>

        <p>${escapeHTML(notification.message)}</p>

      </div>

    `;
    // Play sound according to saved preference
    playSound();
    // Dismiss notification
    document.getElementById('closeExpiryAlert').addEventListener('click', () => {
      notificationQueue.shift();

      showNextNotification();
    });
  }

  //  ESCAPE HTML
  function escapeHTML(value) {
    const element = document.createElement('div');

    element.textContent = value;

    return element.innerHTML;
  }

  // START NOTIFICATION

  showNextNotification();
});
