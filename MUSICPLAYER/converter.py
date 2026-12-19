from pytubefix import YouTube
from pytubefix.cli import on_progress
def bruhconvaudio(bruh):
    url = "url"
    yt = YouTube(bruh, on_progress_callback=on_progress)
    print(yt.title + " has been downloaded" )
    ##ys = yt.streams.get_highest_resolution()
    ys = yt.streams.get_audio_only()
    ys.download()


