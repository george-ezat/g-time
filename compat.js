/* compat.js
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 2 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import St from "gi://St";
import Clutter from "gi://Clutter";

// St.BoxLayout's "vertical" property was removed in GNOME 51, and its
// replacement, "orientation", only exists from GNOME 48. Setting the
// orientation on the layout manager works on every supported version.
export function createVerticalBox(params) {
  const box = new St.BoxLayout(params);
  box.layout_manager.orientation = Clutter.Orientation.VERTICAL;
  return box;
}
