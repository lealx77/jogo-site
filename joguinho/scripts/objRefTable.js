const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.scrollto,
		C3.Behaviors.Platform,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Plugins.Audio,
		C3.Plugins.Keyboard,
		C3.Plugins.Text,
		C3.Plugins.Tilemap,
		C3.Plugins.Sprite.Cnds.IsOutsideLayout,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.Audio.Acts.Play,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.AppendText,
		C3.Plugins.Keyboard.Cnds.OnKey,
		C3.Behaviors.Platform.Cnds.IsOnFloor,
		C3.Plugins.Keyboard.Cnds.IsKeyDown,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Behaviors.Platform.Cnds.CompareSpeed,
		C3.Plugins.System.Acts.NextPrevLayout
	];
};
self.C3_JsPropNameTable = [
	{ScrollTo: 0},
	{Platform: 0},
	{Player: 0},
	{Fundo: 0},
	{Solid: 0},
	{Chao: 0},
	{Abacaxi: 0},
	{Audio: 0},
	{Keyboard: 0},
	{Score: 0},
	{Plataforma: 0},
	{Finish: 0},
	{score: 0}
];

self.InstanceType = {
	Player: class extends self.ISpriteInstance {},
	Fundo: class extends self.ITiledBackgroundInstance {},
	Chao: class extends self.ISpriteInstance {},
	Abacaxi: class extends self.ISpriteInstance {},
	Audio: class extends self.IInstance {},
	Keyboard: class extends self.IInstance {},
	Score: class extends self.ITextInstance {},
	Plataforma: class extends self.ITilemapInstance {},
	Finish: class extends self.ISpriteInstance {}
}