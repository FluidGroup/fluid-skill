package mu.design

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.tooling.preview.PreviewFontScale
import androidx.compose.ui.tooling.preview.PreviewLightDark
import androidx.compose.ui.unit.dp

/** By how much the button asks for attention. [Floating] is for one that lies above content. */
enum class ActionButtonKind { Filled, Soft, Plain, Floating }

/** [Rounded] is the theme's medium corner. A floating button keeps the shape Material gives it. */
enum class ActionButtonShape { Capsule, Rounded }

/**
 * Material 3's own buttons, by the names of this system's four kinds:
 *
 *     ActionButton("Save", onClick = ::save)
 *     ActionButton("Draft", onClick = ::keep, kind = ActionButtonKind.Soft)
 *     ActionButton("Quit", onClick = ::quit, shape = ActionButtonShape.Rounded)
 *
 * One that stays on is Material's own ToggleButton, used as it is.
 * Nothing is drawn here. Both shapes, heights, ripple, type and the TalkBack role are Material's. The colours
 * reach it through the theme: [MuTheme] fills Material's colour roles from the tint.
 * Material has no disabled state for a floating button; leave it out of the screen instead.
 * Uses the values in DS (foundations page). Not compiled yet.
 */
@Composable
fun ActionButton(
  label: String,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
  kind: ActionButtonKind = ActionButtonKind.Filled,
  shape: ActionButtonShape = ActionButtonShape.Capsule,
  icon: Painter? = null,
  enabled: Boolean = true,
) {
  val content: @Composable RowScope.() -> Unit = {
    if (icon != null) {
      Icon(icon, contentDescription = null, Modifier.size(ButtonDefaults.IconSize))
      Spacer(Modifier.size(ButtonDefaults.IconSpacing))
    }
    Text(label)
  }
  val corner = if (shape == ActionButtonShape.Rounded) MaterialTheme.shapes.medium else ButtonDefaults.shape
  when (kind) {
    ActionButtonKind.Filled -> Button(onClick, modifier, enabled, corner, content = content)
    ActionButtonKind.Soft -> FilledTonalButton(onClick, modifier, enabled, corner, content = content)
    // The label is the tint made readable, since a pale tint would not be.
    ActionButtonKind.Plain -> TextButton(onClick, modifier, enabled, corner, colors = ButtonDefaults.textButtonColors(contentColor = DS.tint.ink), content = content)
    // A deep shade of the tint, so that white reads on it whatever the tint is.
    ActionButtonKind.Floating -> ExtendedFloatingActionButton(
      onClick, modifier, containerColor = DS.tint.float, contentColor = DS.palette.onFloat, content = content,
    )
  }
}

@PreviewLightDark
@PreviewFontScale
@Composable
private fun ActionButtonPreview() {
  MuTheme(tintColor = Color(0xFF0A5BD6)) {
    Column(Modifier.padding(24.dp), Arrangement.spacedBy(12.dp)) {
      ActionButton("Save", onClick = {})
      ActionButton("Draft", onClick = {}, kind = ActionButtonKind.Soft)
      ActionButton("Close", onClick = {}, kind = ActionButtonKind.Plain)
      ActionButton("Add", onClick = {}, kind = ActionButtonKind.Floating)
      ActionButton("Quit", onClick = {}, shape = ActionButtonShape.Rounded)
    }
  }
}
