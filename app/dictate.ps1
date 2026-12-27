param([switch]$Speak)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Speech
if ($Speak) {
    $speaker = [System.Speech.Synthesis.SpeechSynthesizer]::new()
    try { $speaker.Speak([Console]::ReadLine()) } finally { $speaker.Dispose() }
    exit
}
$culture = [Globalization.CultureInfo]::GetCultureInfo('en-US')
$engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($culture)
try {
    # Proven high-accuracy command grammar (DictationGrammar alone scores 0.06-0.12
    # and conflicts with Choices when loaded together in System.Speech).
    $cmds = [string[]]@(
        'open chrome', 'open paint', 'open notepad', 'open calculator', 'open youtube',
        'open settings', 'open files', 'open file explorer', 'open explorer',
        'open vscode', 'open visual studio code', 'open terminal', 'open command prompt',
        'open camera', 'open spotify', 'open maps', 'open google',
        'volume up', 'volume down', 'increase volume', 'decrease volume', 'louder', 'quieter',
        'mute', 'unmute', 'toggle mute',
        'play', 'pause', 'resume', 'play pause', 'pause music', 'play music', 'pause video', 'play video',
        'next song', 'next track', 'skip song', 'previous song', 'previous track',
        'lock pc', 'lock screen', 'lock computer',
        'take a screenshot', 'save screenshot', 'screenshot',
        'scroll down', 'scroll up', 'go down', 'go up',
        'new tab', 'close tab', 'next tab', 'previous tab',
        'close window', 'minimize window', 'maximize window', 'show desktop',
        'open paint and draw a circle', 'open paint and draw a square', 'open paint and draw a rectangle',
        'draw a circle', 'draw a square', 'draw a line',
        'open youtube and play music', 'search youtube', 'search google',
        'show numbers', 'what time is it', 'help', 'stop'
    )
    $gb = [System.Speech.Recognition.GrammarBuilder]::new()
    $gb.Culture = $culture
    $gb.Append([System.Speech.Recognition.Choices]::new($cmds))
    $engine.LoadGrammar([System.Speech.Recognition.Grammar]::new($gb))

    $engine.SetInputToDefaultAudioDevice()
    $engine.InitialSilenceTimeout = [TimeSpan]::FromSeconds(10)
    $engine.EndSilenceTimeout = [TimeSpan]::FromSeconds(0.9)
    $engine.BabbleTimeout = [TimeSpan]::FromSeconds(12)
    [Console]::WriteLine('READY')
    [Console]::Out.Flush()
    while ($true) {
        $r = $engine.Recognize([TimeSpan]::FromSeconds(10))
        if ($null -ne $r -and $r.Text) {
            if ($r.Confidence -ge 0.45) {
                [Console]::WriteLine('TEXT ' + $r.Text)
                [Console]::Out.Flush()
            } else {
                [Console]::WriteLine('LOW ' + [math]::Round($r.Confidence, 2) + ' ' + $r.Text)
                [Console]::Out.Flush()
            }
        }
    }
} catch {
    [Console]::WriteLine('ERROR ' + $_.Exception.Message)
    [Console]::Out.Flush()
} finally {
    $engine.Dispose()
}
