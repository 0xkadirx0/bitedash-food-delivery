Add-Type -AssemblyName System.Drawing

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Out = Join-Path $Root "screenshots"

function New-RoundRect($x, $y, $w, $h, $r) {
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function Fill-Round($g, $brush, $x, $y, $w, $h, $r) {
  $path = New-RoundRect $x $y $w $h $r
  $g.FillPath($brush, $path)
  $path.Dispose()
}

function Draw-Round($g, $pen, $x, $y, $w, $h, $r) {
  $path = New-RoundRect $x $y $w $h $r
  $g.DrawPath($pen, $path)
  $path.Dispose()
}

function Draw-Label($g, $text, $font, $brush, $x, $y, $w, $h) {
  $rect = [System.Drawing.RectangleF]::new($x, $y, $w, $h)
  $g.DrawString($text, $font, $brush, $rect)
}

function New-Canvas {
  $bmp = [System.Drawing.Bitmap]::new(1908, 881)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear([System.Drawing.Color]::FromArgb(248, 250, 247))
  return @($bmp, $g)
}

$Ink = [System.Drawing.Color]::FromArgb(31, 37, 45)
$Muted = [System.Drawing.Color]::FromArgb(91, 108, 132)
$Line = [System.Drawing.Color]::FromArgb(223, 229, 236)
$Accent = [System.Drawing.Color]::FromArgb(209, 77, 47)
$Green = [System.Drawing.Color]::FromArgb(47, 143, 91)
$Blue = [System.Drawing.Color]::FromArgb(36, 107, 159)
$Amber = [System.Drawing.Color]::FromArgb(242, 184, 75)

$WhiteB = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
$InkB = [System.Drawing.SolidBrush]::new($Ink)
$MutedB = [System.Drawing.SolidBrush]::new($Muted)
$AccentB = [System.Drawing.SolidBrush]::new($Accent)
$GreenB = [System.Drawing.SolidBrush]::new($Green)
$BlueB = [System.Drawing.SolidBrush]::new($Blue)
$AmberB = [System.Drawing.SolidBrush]::new($Amber)
$LineP = [System.Drawing.Pen]::new($Line, 1)

$FontBrand = [System.Drawing.Font]::new("Segoe UI", 18, [System.Drawing.FontStyle]::Bold)
$FontNav = [System.Drawing.Font]::new("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
$FontEye = [System.Drawing.Font]::new("Segoe UI", 20, [System.Drawing.FontStyle]::Bold)
$FontHero = [System.Drawing.Font]::new("Segoe UI", 58, [System.Drawing.FontStyle]::Bold)
$FontBody = [System.Drawing.Font]::new("Segoe UI", 19, [System.Drawing.FontStyle]::Regular)
$FontBtn = [System.Drawing.Font]::new("Segoe UI", 17, [System.Drawing.FontStyle]::Bold)
$FontCardTitle = [System.Drawing.Font]::new("Segoe UI", 21, [System.Drawing.FontStyle]::Bold)
$FontCard = [System.Drawing.Font]::new("Segoe UI", 17, [System.Drawing.FontStyle]::Regular)
$FontSmallBold = [System.Drawing.Font]::new("Segoe UI", 14, [System.Drawing.FontStyle]::Bold)
$FontBigStat = [System.Drawing.Font]::new("Segoe UI", 32, [System.Drawing.FontStyle]::Bold)

function Draw-Header($g) {
  $g.FillRectangle($WhiteB, 0, 0, 1908, 93)
  $g.DrawLine($LineP, 0, 92, 1908, 92)
  Fill-Round $g $AccentB 62 21 48 48 8
  Draw-Label $g "B" ([System.Drawing.Font]::new("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)) $WhiteB 79 31 24 24
  Draw-Label $g "BiteDash" $FontBrand $InkB 124 35 160 34
  Draw-Label $g "Restaurants   Cart   Track" $FontNav $InkB 832 36 330 34
  Fill-Round $g $InkB 1695 16 140 61 8
  Draw-Label $g "Cart" $FontBtn $WhiteB 1713 35 58 24
  Fill-Round $g $WhiteB 1776 30 33 33 16
  Draw-Label $g "0" $FontBtn $InkB 1786 33 22 24
}

$pair = New-Canvas
$bmp = $pair[0]
$g = $pair[1]
Draw-Header $g
Draw-Label $g "ONLINE FOOD DELIVERY" $FontEye $MutedB 202 120 380 40
Draw-Label $g "Restaurant`nfood delivered`nfast, tracked`nclearly." $FontHero $InkB 202 176 790 390
Draw-Label $g "Browse local restaurants, filter by cuisine, build an order, apply a promo" $FontBody $MutedB 202 600 760 32
Draw-Label $g "code, and track delivery status from one responsive web app." $FontBody $MutedB 202 636 760 32
Fill-Round $g $WhiteB 202 695 728 72 8
Draw-Round $g $LineP 202 695 728 72 8
Draw-Label $g "Deliver`nto" $FontSmallBold $MutedB 226 708 80 52
Draw-Label $g "Campus Dorm Building A" $FontBody $InkB 326 724 360 32
Fill-Round $g $AccentB 795 702 128 58 8
Draw-Label $g "Update" $FontBtn $WhiteB 817 719 90 28
Fill-Round $g $AccentB 202 798 165 58 8
Draw-Label $g "Start Order" $FontBtn $WhiteB 222 815 136 28
Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(237, 241, 245))) 382 798 172 58 8
Draw-Label $g "Track Order" $FontBtn $InkB 402 815 136 28
Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(246, 230, 198))) 1018 214 660 540 8
Draw-Round $g $LineP 1018 214 660 540 8
Fill-Round $g $WhiteB 1122 216 450 536 34
Draw-Round $g ([System.Drawing.Pen]::new($Ink, 12)) 1122 216 450 536 34
Fill-Round $g $InkB 1290 250 115 11 5
Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(235, 246, 241))) 1157 280 380 237 8
for ($x = 1202; $x -lt 1530; $x += 45) { $g.DrawLine([System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(197, 222, 225), 1), $x, 280, $x, 517) }
for ($y = 325; $y -lt 517; $y += 45) { $g.DrawLine([System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(197, 222, 225), 1), 1157, $y, 1537, $y) }
$g.DrawLine([System.Drawing.Pen]::new($Blue, 6), 1240, 368, 1469, 368)
$g.DrawLine([System.Drawing.Pen]::new($Blue, 6), 1469, 368, 1469, 452)
Fill-Round $g $AccentB 1213 429 25 25 13
Fill-Round $g $GreenB 1444 336 25 25 13
Fill-Round $g $WhiteB 1157 537 380 89 8
Draw-Round $g $LineP 1157 537 380 89 8
Fill-Round $g $GreenB 1174 556 52 52 26
Draw-Label $g "MK" ([System.Drawing.Font]::new("Segoe UI", 18, [System.Drawing.FontStyle]::Bold)) $WhiteB 1184 570 40 30
Draw-Label $g "Courier assigned" $FontBrand $InkB 1240 558 220 30
Draw-Label $g "Arriving in 18 min" $FontBody $MutedB 1240 592 220 30
Fill-Round $g $WhiteB 1157 646 380 62 8
Draw-Round $g $LineP 1157 646 380 62 8
Draw-Label $g "Urban Grill" $FontBrand $InkB 1174 668 150 30
Draw-Label $g "2 items" $FontBody $MutedB 1384 668 100 30
Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(248, 255, 255, 255))) 1422 590 224 132 8
Draw-Round $g $LineP 1422 590 224 132 8
Draw-Label $g "Live ETA" $FontBtn $InkB 1444 620 120 30
Draw-Label $g "18 min" ([System.Drawing.Font]::new("Segoe UI", 30, [System.Drawing.FontStyle]::Bold)) $AccentB 1444 657 160 50
$bmp.Save((Join-Path $Out "bitedash-desktop.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()

$pair = New-Canvas
$bmp = $pair[0]
$g = $pair[1]
Draw-Header $g
$stats = @(@("24", "partner restaurants"), @("4.7", "average rating"), @("28 min", "average delivery"), @("98%", "successful orders"))
$x = 199
foreach ($stat in $stats) {
  Fill-Round $g $WhiteB $x 92 358 97 8
  Draw-Round $g $LineP $x 92 358 97 8
  Draw-Label $g $stat[0] $FontBigStat $InkB ($x + 20) 100 180 44
  Draw-Label $g $stat[1] $FontBody $MutedB ($x + 20) 149 260 32
  $x += 372
}
Fill-Round $g $WhiteB 199 218 1474 140 8
Draw-Round $g $LineP 199 218 1474 140 8
Draw-Label $g "Search meals" $FontBtn $InkB 220 246 180 30
Draw-Label $g "Cuisine" $FontBtn $InkB 837 246 120 30
Draw-Label $g "Sort" $FontBtn $InkB 1254 246 120 30
Fill-Round $g $WhiteB 220 277 599 61 8
Draw-Round $g $LineP 220 277 599 61 8
Draw-Label $g "Burger, sushi, salad..." $FontBtn $MutedB 236 299 300 30
Fill-Round $g $WhiteB 837 277 399 61 8
Draw-Round $g $LineP 837 277 399 61 8
Draw-Label $g "All cuisines" $FontBtn $InkB 858 299 180 30
Fill-Round $g $WhiteB 1254 277 399 61 8
Draw-Round $g $LineP 1254 277 399 61 8
Draw-Label $g "Recommended" $FontBtn $InkB 1275 299 180 30
Draw-Label $g "CHOOSE RESTAURANT" $FontSmallBold $MutedB 199 396 260 30
Draw-Label $g "Restaurants Near You" ([System.Drawing.Font]::new("Segoe UI", 34, [System.Drawing.FontStyle]::Bold)) $InkB 199 432 600 60
Draw-Label $g "4 restaurants" $FontBody $MutedB 1560 427 160 40
$cards = @(
  @("Urban Grill", "American - 1.4 mi - 25 min", "Free drink over `$25", "4.8 rating", "1,260 reviews", $Accent),
  @("Green Bowl", "Healthy - 0.9 mi - 21 min", "Low delivery fee", "4.6 rating", "780 reviews", $Green),
  @("Sushi Lane", "Japanese - 2.1 mi - 32 min", "15% off rolls", "4.7 rating", "940 reviews", [System.Drawing.Color]::FromArgb(31, 122, 140)),
  @("Pizza Forge", "Italian - 1.8 mi - 29 min", "Family combo deals", "4.5 rating", "1,110 reviews", [System.Drawing.Color]::FromArgb(179, 106, 0))
)
$x = 199
foreach ($card in $cards) {
  Fill-Round $g $WhiteB $x 512 358 360 8
  Draw-Round $g $LineP $x 512 358 360 8
  Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(244, 226, 221))) ($x + 21) 533 314 118 8
  $cardBrush = [System.Drawing.SolidBrush]::new($card[5])
  Fill-Round $g $cardBrush ($x + 52) 568 115 45 22
  Fill-Round $g $AmberB ($x + 132) 608 100 24 12
  Fill-Round $g $GreenB ($x + 235) 559 66 66 33
  Draw-Label $g $card[0] $FontCardTitle $InkB ($x + 21) 676 280 36
  Draw-Label $g $card[1] $FontCard $MutedB ($x + 21) 730 300 34
  Fill-Round $g ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 244, 223))) ($x + 21) 787 210 40 20
  Draw-Label $g $card[2] $FontSmallBold ([System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(139, 86, 0))) ($x + 34) 797 190 24
  Draw-Label $g $card[3] $FontBtn $InkB ($x + 21) 852 120 30
  Draw-Label $g $card[4] $FontCard $InkB ($x + 215) 852 130 30
  $x += 373
}
$bmp.Save((Join-Path $Out "bitedash-restaurants.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
